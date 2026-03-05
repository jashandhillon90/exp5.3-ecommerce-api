import mongoose from 'mongoose';

// Configuration layer: handles database connectivity.
// This isolates connection logic from the rest of the application.

const connectDB = async () => {
  try {
    // Purani line: const uri = process.env.MONGO_URI; 
// Nayi line (Exactly ye likhiye):
const uri = process.env.MONGODB_URI || process.env.MONGO_URI; // Fallback hata dein taaki error saaf dikhe
if (!uri) {
  console.error("Error: MONGO_URI is not defined in .env file!");
}
await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

export default connectDB;
