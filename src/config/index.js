import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'default_access_secret_change_in_prod',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret_change_in_prod',
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
  },
  bootstrapCeo: {
    email: (process.env.CEO_EMAIL || 'srinivaska2103@gmail.com').toLowerCase().trim(),
    password: process.env.CEO_INITIAL_PASSWORD || process.env.CEO_PASSWORD || 'VexaCeoSecure@2026!',
    firstName: process.env.CEO_FIRST_NAME || 'Srinivas',
    lastName: process.env.CEO_LAST_NAME || 'CEO'
  }
};
