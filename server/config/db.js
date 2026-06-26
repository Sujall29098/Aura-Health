import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aurahealth');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Ensure MongoDB is running locally or MONGODB_URI is correctly configured in .env');
    // We won't exit the process immediately, so the server can run in "mock mode" or show error responses.
  }
};

export default connectDB;
