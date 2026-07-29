const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // For local databases, use 127.0.0.1 instead of localhost for Node 18+ compatibility
    const conn = await mongoose.connect('mongodb://localhost:27017/get_me_funding');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
