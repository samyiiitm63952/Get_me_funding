import mongoose from 'mongoose';

// Cache the connection to avoid reconnecting on every request (important for Next.js)
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    // For local databases, use 127.0.0.1 instead of localhost for Node 18+ compatibility
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/get_me_funding');
    isConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Do NOT call process.exit() — that kills the Next.js server and causes HTML error pages
    throw new Error(`MongoDB connection failed: ${error.message}`);
  }
};

export default connectDB;
