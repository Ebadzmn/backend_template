import mongoose from 'mongoose';
import { env } from '../config';

export const connectDB = async () => {
  try {
    if (!env.databaseUrl) {
      throw new Error('Database URL is not provided in env.');
    }
    
    await mongoose.connect(env.databaseUrl);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1);
  }
};
