import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';

export const SESSION_COOKIE = 'bl_admin_session';
const LOCAL_AUTH_FILE = path.join(process.cwd(), 'content', '.admin-auth.json');

function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error('SESSION_SECRET is not set — add it to .env / Vercel environment.');
  return s;
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, hash] = stored.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function safeEqualString(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function getStoredAdminPasswordHash() {
  try {
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    const doc = await db.collection('admin_auth').findOne({ _id: 'admin' });
    if (doc?.passwordHash) return doc.passwordHash;
  } catch {
    // Fallback to local file if MongoDB is unavailable
  }
  try {
    const raw = await fs.readFile(LOCAL_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed?.passwordHash || null;
  } catch {
    return null;
  }
}

export async function saveAdminPassword(newPassword) {
  const passwordHash = hashPassword(newPassword);
  let savedToDb = false;
  try {
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    await db.collection('admin_auth').updateOne(
      { _id: 'admin' },
      { $set: { passwordHash, updatedAt: new Date() } },
      { upsert: true }
    );
    savedToDb = true;
  } catch {
    // Fallback to local file
  }
  if (!savedToDb) {
    await fs.mkdir(path.dirname(LOCAL_AUTH_FILE), { recursive: true });
    await fs.writeFile(
      LOCAL_AUTH_FILE,
      JSON.stringify({ passwordHash, updatedAt: new Date().toISOString() }, null, 2)
    );
  }
}

export async function verifyAdminPassword(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;
  if (!expectedUser || !expectedPass) {
    return { configured: false, valid: false };
  }
  if (!safeEqualString(username, expectedUser)) {
    return { configured: true, valid: false };
  }
  const storedHash = await getStoredAdminPasswordHash();
  if (storedHash) {
    return { configured: true, valid: verifyPasswordHash(password, storedHash) };
  }
  return { configured: true, valid: safeEqualString(password, expectedPass) };
}

export function createResetToken(username, ttlMs = 15 * 60_000) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + ttlMs })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifyResetToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  if (expected.length !== sig.length) return null;
  try {
    const ok = crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(sig, 'hex'));
    if (!ok) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data?.u || !data?.exp || Date.now() > data.exp) return null;
    return data.u;
  } catch {
    return null;
  }
}

function sign(name) {
  return crypto.createHmac('sha256', getSecret()).update(name).digest('hex');
}

// Cookie value: "<username>.<hmac-sha256(username)>"
export function createSessionCookie(name) {
  return `${name}.${sign(name)}`;
}

export function verifySessionCookie(value) {
  if (!value) return null;
  const i = value.lastIndexOf('.');
  if (i < 1) return null;
  const name = value.slice(0, i);
  const sig = value.slice(i + 1);
  const expected = sign(name);
  if (expected.length !== sig.length) return null;
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(sig, 'hex')) ? name : null;
  } catch {
    return null;
  }
}

export function authCookieAttributes() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8, // 8 hours
  };
}

export function clearCookieAttributes() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  };
}

// Read the session cookie off a request's Cookie header.
export function readSessionCookie(cookieHeader) {
  if (!cookieHeader) return null;
  const m = cookieHeader.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
  return m ? m[1] : null;
}

// For route handlers: returns the admin username if the request carries a valid
// session, otherwise null. Callers return 401 on null.
export function requireAdmin(cookieHeader) {
  return verifySessionCookie(readSessionCookie(cookieHeader));
}
