import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let memoryServer;

export const connectDB = async () => {
  mongoose.set('strictQuery', true);

  if (env.mongoUri === 'memory') {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    logger.info('In-memory MongoDB connected');
    return;
  }

  await mongoose.connect(env.mongoUri);
  logger.info('MongoDB connected');
};

export const stopDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) await memoryServer.stop();
};
