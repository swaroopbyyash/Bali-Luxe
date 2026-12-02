import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'baliluxe';

if (!uri) {
  console.error('MONGODB_URI is not set in .env');
  process.exit(1);
}

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('Connected to MongoDB for blog seeding...');
    const db = client.db(dbName);
    const blogsCol = db.collection('blogs');

    const dataPath = path.join(__dirname, '..', 'content', 'blogs.json');
    const raw = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    await blogsCol.createIndex({ slug: 1 }, { unique: true });
    await blogsCol.createIndex({ publishedAt: -1 });

    const operations = raw.map((item) => ({
      updateOne: {
        filter: { slug: item.slug },
        update: {
          $set: { ...item, updatedAt: new Date() },
          $setOnInsert: { createdAt: new Date() },
        },
        upsert: true,
      },
    }));

    const result = await blogsCol.bulkWrite(operations);
    console.log(`Successfully seeded ${raw.length} blog posts!`);
    console.log(`Matched: ${result.matchedCount}, Upserted: ${result.upsertedCount}, Modified: ${result.modifiedCount}`);

    const all = await blogsCol.find({}, { projection: { slug: 1, tag: 1, title: 1 } }).toArray();
    console.log('\nCurrent blogs in MongoDB:');
    console.table(all);
  } catch (err) {
    console.error('Blog seeding error:', err);
  } finally {
    await client.close();
  }
}

seed();
