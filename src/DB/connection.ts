import mongoose from 'mongoose';
import { env } from '../config';
import { logger, errorLogger } from '../shared/logger';

export const connectDB = async () => {
  try {
    if (!env.databaseUrl) {
      throw new Error('Database URL is not provided in env.');
    }
    
    await mongoose.connect(env.databaseUrl);
    logger.info('Successfully connected to MongoDB Database');
  } catch (error) {
    errorLogger.error('Failed to connect to MongoDB', error);
    process.exit(1);
  }
};
