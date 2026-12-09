import mongoose from "mongoose";

async function connectDB() {
  const connectionString = process.env.MONGO_URI;

  if (!connectionString) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env.");
  }

  await mongoose.connect(connectionString, {
    serverSelectionTimeoutMS: 5000
  });

  console.log("MongoDB connected");
}

export default connectDB;
