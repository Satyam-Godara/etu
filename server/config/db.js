import mongoose from 'mongoose';

let dbConnected = false;

export async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/etu_studios';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    dbConnected = true;
    console.log(`[DB] Connected to MongoDB: ${uri}`);
  } catch (err) {
    dbConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message}). Running in resilient in-memory seed mode.`);
  }
  return dbConnected;
}

export function isDBConnected() {
  return dbConnected && mongoose.connection.readyState === 1;
}
