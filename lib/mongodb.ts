

import { MongoClient, type Db } from "mongodb"

let cachedDb: Db | null = null
let cachedClient: MongoClient | null = null

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error("MONGODB_URI environment variable is not defined")
  }

  try {
    const client = new MongoClient(mongoUri)
    await client.connect()

    const db = client.db(process.env.MONGODB_DB_NAME || "timezone_manager")

    cachedClient = client
    cachedDb = db

    console.log("Connected to MongoDB")
    return { client, db }
  } catch (error) {
    console.error("MongoDB connection error:", error)
    throw error
  }
}
