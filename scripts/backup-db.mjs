#!/usr/bin/env node
/**
 * Database Backup Script
 * Exports all MongoDB collections (or local content/*.json fallback) to backups/<timestamp>/
 * Usage: npm run db:backup
 */
import fs from 'fs/promises';
import path from 'path';
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const TIMESTAMP = new Date().toISOString().replace(/[:.]/g, '-');
const BACKUP_DIR = path.join(process.cwd(), 'backups', TIMESTAMP);

async function backupLocalContent() {
  const contentDir = path.join(process.cwd(), 'content');
  const files = await fs.readdir(contentDir).catch(() => []);
  const copied = [];
  for (const file of files) {
    if (!file.endsWith('.json') || file.startsWith('.')) continue;
    const src = path.join(contentDir, file);
    const dst = path.join(BACKUP_DIR, `local_${file}`);
    await fs.copyFile(src, dst);
    copied.push(file);
  }
  return copied;
}

async function main() {
  await fs.mkdir(BACKUP_DIR, { recursive: true });
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || 'bali_luxe';

  if (uri) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    try {
      await client.connect();
      const db = client.db(dbName);
      const collections = await db.listCollections().toArray();
      const summary = {};
      for (const col of collections) {
        if (col.name === 'admin_auth') continue; // never export auth hashes in plain backup
        const docs = await db.collection(col.name).find({}).toArray();
        await fs.writeFile(
          path.join(BACKUP_DIR, `${col.name}.json`),
          JSON.stringify(docs, null, 2)
        );
        summary[col.name] = docs.length;
      }
      console.log(`MongoDB backup complete -> ${BACKUP_DIR}`, summary);
    } catch (err) {
      console.warn(`MongoDB unreachable (${err.message}); backing up local content/ JSON files instead.`);
    } finally {
      await client.close().catch(() => {});
    }
  } else {
    console.log('MONGODB_URI not set; backing up local content/ JSON files.');
  }

  const localCopied = await backupLocalContent();
  console.log(`Local content files backed up (${localCopied.length}):`, localCopied);
}

main().catch((err) => {
  console.error('Backup failed:', err);
  process.exit(1);
});
