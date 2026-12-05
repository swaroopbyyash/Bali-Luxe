import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'baliluxe';

if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

const clientOptions = {
  maxPoolSize: 10,
  minPoolSize: 0,
  serverSelectionTimeoutMS: 2000,
  connectTimeoutMS: 2000,
  socketTimeoutMS: 5000,
};

// Reuse a single MongoClient promise across requests in both dev (HMR) and
// production (warm server/serverless instances) to avoid repeated TLS handshakes.
const globalForMongo = globalThis;

function getClientPromise() {
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri, clientOptions).connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb() {
  // Fast circuit breaker: if Atlas timed out recently, fail fast (<1ms) for 30s
  // so SSR/ISR pages & APIs immediately serve fallback data instead of stalling.
  if (globalForMongo._mongoCircuitOpenUntil && Date.now() < globalForMongo._mongoCircuitOpenUntil) {
    throw new Error('MongoDB circuit open — serving fallback data');
  }

  try {
    const connected = await getClientPromise();
    globalForMongo._mongoCircuitOpenUntil = 0;
    return connected.db(dbName);
  } catch (err) {
    globalForMongo._mongoClientPromise = null;
    globalForMongo._mongoCircuitOpenUntil = Date.now() + 30_000;
    throw err;
  }
}

export default getDb;
