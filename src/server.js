import http from 'http';
import app from './app.js';
import { config } from './config/index.js';
import prisma from './config/prisma.js';
import { initSocketServer } from './realtime/socket.js';
import { ReminderScheduler } from './services/reminderScheduler.js';
import { processOutboxQueue } from './utils/outboxQueue.js';

const PORT = config.port;

const httpServer = http.createServer(app);

// Initialize Socket.IO real-time server
initSocketServer(httpServer);

// Initialize Automated Reminder Scheduler & Process Pending Outbox
ReminderScheduler.init();
processOutboxQueue().catch((err) => console.error('Initial outbox flush error:', err.message));

const server = httpServer.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 FREELANCE TECH Backend Server is running!`);
  console.log(` Port:        ${PORT}`);
  console.log(` Environment: ${config.nodeEnv}`);
  console.log(` Health URL:  http://localhost:${PORT}/api/v1/health`);
  console.log(` Real-time:   Socket.IO Active`);
  console.log(` Scheduler:   Reminders & Email Outbox Active`);
  console.log(`===============================================`);
});

// Graceful Shutdown
const handleShutdown = async (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    console.log('HTTP server closed.');
    try {
      await prisma.$disconnect();
      console.log('Prisma database client disconnected.');
    } catch (err) {
      console.error('Error during database disconnect:', err.message);
    }
    process.exit(0);
  });

  // Force close after 10s if graceful shutdown hangs
  setTimeout(() => {
    console.error('Could not close connections in time, forcefully shutting down.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));
