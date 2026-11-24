import { MongoClient, Db } from "mongodb";
import { env } from "./env";

let client: MongoClient | null = null;
let db: Db | null = null;

export const connectDB = async (): Promise<Db> => {
    if (db) return db;
    client = new MongoClient(env.mongoUri);
    await client.connect();
    db = client.db(env.dbName);
    console.log(`MongoDB connected: ${env.dbName}`);
    return db;
};

export const getDB = (): Db => {
    if (!db) throw new Error("Database not initialized. Call connectDB first.");
    return db;
};