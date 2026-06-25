import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  jwt: {
    secret: process.env.JWT_SECRET || 'secret',
    expiresIn: process.env.JWT_EXPIRES || '1d',
    refreshSecret: process.env.REFRESH_SECRET || 'refresh_secret',
    refreshExpiresIn: process.env.REFRESH_EXPIRES || '365d',
    cookieSecret: process.env.COOKIE_SECRET || 'cookie_secret',
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: process.env.SMTP_PORT || 2525,
    user: process.env.SMTP_USER || '',
    password: process.env.SMTP_PASSWORD || '',
  }
};
