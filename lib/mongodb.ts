import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not set");
}

const g = globalThis as unknown as {
  _mongo?: MongoClient;
  _mongoPromise?: Promise<MongoClient>;
};

export const mongoClient = (g._mongo ??= new MongoClient(uri));

export const mongoClientPromise = (g._mongoPromise ??= mongoClient.connect());

export const db = mongoClient.db(process.env.MONGODB_DB);
