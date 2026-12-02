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
  console.error("MONGODB_URI is not set in .env");
  process.exit(1);
}

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected to MongoDB for seeding...");
    const db = client.db(dbName);
    const listingsCol = db.collection('listings');

    // Read preview data
    const dataPath = path.join(__dirname, '..', 'preview', '_data.json');
    const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    // Create unique index on slug
    await listingsCol.createIndex({ slug: 1 }, { unique: true });
    await listingsCol.createIndex({ status: 1 });

    const operations = Object.entries(rawData).map(([slug, item]) => {
      const doc = {
        slug,
        ...item,
        updatedAt: new Date(),
      };
      return {
        updateOne: {
          filter: { slug },
          update: {
            $set: doc,
            $setOnInsert: { createdAt: new Date() }
          },
          upsert: true
        }
      };
    });

    const result = await listingsCol.bulkWrite(operations);
    console.log(`Successfully seeded ${Object.keys(rawData).length} listings!`);
    console.log(`Matched: ${result.matchedCount}, Upserted: ${result.upsertedCount}, Modified: ${result.modifiedCount}`);

    const allDocs = await listingsCol.find({}, { projection: { slug: 1, title: 1, status: 1, price: 1 } }).toArray();
    console.log("\nCurrent listings in MongoDB:");
    console.table(allDocs);

  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await client.close();
  }
}

seed();
