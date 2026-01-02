import { MongoClient } from "mongodb";

export const connectDB = async () => {
  const client = new MongoClient(process.env.MONGO_URI || "mongodb://localhost:27017");

  await client.connect();
  console.log("MongoDB connected successfully");

  return client.db(process.env.DB_NAME || "eventsDB");
};