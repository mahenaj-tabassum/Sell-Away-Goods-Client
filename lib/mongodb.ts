import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set");

// Reuse one client across hot reloads in dev
const g = globalThis as unknown as { _mongo?: MongoClient };
export const mongoClient = (g._mongo ??= new MongoClient(uri));
export const db = mongoClient.db(process.env.MONGODB_DB);
