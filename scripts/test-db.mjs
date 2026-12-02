import 'dotenv/config';
import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("MONGODB_URI is not defined in .env");
  process.exit(1);
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await client.connect();
    // Send a ping to confirm a successful connection
    const adminDb = client.db("admin");
    const pingResult = await adminDb.command({ ping: 1 });
    console.log("Ping result:", pingResult);
    console.log("Successfully connected to MongoDB Atlas!");

    const db = client.db(process.env.MONGODB_DB || "baliluxe");
    const collections = await db.listCollections().toArray();
    console.log(`Current collections in database '${db.databaseName}':`, collections.map(c => c.name));
  } catch (err) {
    console.error("MongoDB connection failed:", err);
  } finally {
    await client.close();
  }
}

run();
