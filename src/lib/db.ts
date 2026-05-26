import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  // MONGODB_URI not defined - will throw error on connect
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalAny = global as { mongoose?: MongooseCache };

let cached: MongooseCache = globalAny.mongoose || { conn: null, promise: null };

if (!globalAny.mongoose) {
  globalAny.mongoose = cached;
}

export async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined. Please create .env.local file with MONGODB_URI=your_mongodb_connection_string');
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
