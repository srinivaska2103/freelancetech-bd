import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { config } from './config/index.js';
import apiRoutes from './routes/index.js';
import performanceRoutes from './modules/performance/performance.routes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';
import { getModernDashboardHtml } from './views/modernDashboardHtml.js';

const app = express();

// Disable ETag generation to prevent 304 NOT MODIFIED on dynamic API data
app.set('etag', false);

// Security HTTP headers with cross-origin media support
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);

// CORS configuration
app.use(
  cors({
    origin: config.corsOrigin === '*' ? true : config.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id', 'Cache-Control', 'Pragma']
  })
);

// Body parsers (registered early so request body is parsed for logging)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Centralized Request & Response Terminal Logger
app.use(requestLogger);

// Static file serving for uploads
app.use('/uploads', express.static('uploads'));

// Modern Developer UI for Root /
app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(getModernDashboardHtml());
});

// Disable caching on dynamic API routes so clients always receive 200 OK with fresh data
app.use('/api/v1', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// API Routes
app.use('/api/v1/performance', performanceRoutes);
app.use('/api/v1', apiRoutes);

// 404 & Centralized Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

