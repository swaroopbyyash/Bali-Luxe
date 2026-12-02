import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'baliluxe';

if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

const clientOptions = {
  serverSelectionTimeoutMS: 2000,
  connectTimeoutMS: 2000,
};

function createConnection() {
  return new MongoClient(uri, clientOptions).connect();
}

// In dev, share one client across hot reloads. In production (serverless)
// each lambda gets a fresh client — that's fine and expected.
let devClientPromise = null;
let circuitOpenUntil = 0;

export async function getDb() {
  // Fast circuit breaker: if Atlas timed out recently, fail fast (<1ms) for 30s
  // so SSR pages & APIs immediately serve bundled fallback data instead of stalling 15s+.
  if (Date.now() < circuitOpenUntil) {
    throw new Error('MongoDB circuit open — serving fallback data');
  }

  let promise;
  if (process.env.NODE_ENV === 'development') {
    if (!devClientPromise) devClientPromise = createConnection();
    promise = devClientPromise;
  } else {
    promise = createConnection();
  }
  try {
    const connected = await promise;
    circuitOpenUntil = 0;
    return connected.db(dbName);
  } catch (err) {
    devClientPromise = null;
    circuitOpenUntil = Date.now() + 30_000;
    throw err;
  }
}

export default getDb;
