// src/config/db.mjs
import mongoose from 'mongoose';


export default async function connectDB(mongoURI) {
if (!mongoURI) throw new Error('MONGO_URI not provided in .env');


try {
await mongoose.connect(mongoURI);
console.log('✅ MongoDB connected');
} catch (err) {
console.error('❌ MongoDB connection error:', err.message);
throw err; // rethrow so server startup fails visibly
}
}