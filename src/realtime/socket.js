import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import prisma from '../config/prisma.js';

let ioInstance = null;

// Connected users mapping: userId -> Set of socket IDs
const userSocketsMap = new Map();

export const initSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: config.corsOrigin === '*' ? true : config.corsOrigin,
      credentials: true,
      methods: ['GET', 'POST']
    },
    pingTimeout: 60000,
    pingInterval: 25000,
    maxHttpBufferSize: 1e7 // 10MB
  });

  // Socket Authentication Middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.query?.token;
      if (!token) {
        return next(new Error('Authentication error: Missing token'));
      }

      const decoded = jwt.verify(token, config.jwt.accessSecret);
      if (!decoded?.userId) {
        return next(new Error('Authentication error: Invalid token'));
      }

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          companyId: true,
          avatarUrl: true
        }
      });

      if (!user) {
        return next(new Error('Authentication error: User not found'));
      }

      socket.user = user;
      next();
    } catch (err) {
      return next(new Error('Authentication error: ' + err.message));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user.id;

    // Track active connection
    if (!userSocketsMap.has(userId)) {
      userSocketsMap.set(userId, new Set());
    }
    userSocketsMap.get(userId).add(socket.id);

    // Send the currently connected online user IDs to this connected socket
    socket.emit('users:online', Array.from(userSocketsMap.keys()));

    // Broadcast online status to others
    socket.broadcast.emit('user:status', {
      userId,
      status: 'ONLINE',
      lastSeen: new Date()
    });

    // Join personal user room for direct notifications & unread updates
    socket.join(`user_${userId}`);

    // Join conversation rooms the user belongs to (with membership & companyId verification)
    socket.on('conversation:join', async (conversationId) => {
      if (!conversationId) return;
      try {
        const membership = await prisma.conversationMember.findFirst({
          where: {
            conversationId,
            userId,
            conversation: socket.user.companyId ? { companyId: socket.user.companyId } : undefined
          }
        });
        if (membership) {
          socket.join(`conv_${conversationId}`);
        }
      } catch (err) {
        console.error('[Socket] conversation:join verification error:', err.message);
      }
    });

    socket.on('conversation:leave', (conversationId) => {
      if (conversationId) {
        socket.leave(`conv_${conversationId}`);
      }
    });

    // Real-time typing indicators
    socket.on('typing:start', ({ conversationId }) => {
      if (conversationId) {
        socket.to(`conv_${conversationId}`).emit('typing:display', {
          conversationId,
          userId: socket.user.id,
          userName: `${socket.user.firstName} ${socket.user.lastName}`
        });
      }
    });

    socket.on('typing:stop', ({ conversationId }) => {
      if (conversationId) {
        socket.to(`conv_${conversationId}`).emit('typing:hide', {
          conversationId,
          userId: socket.user.id,
          userName: `${socket.user.firstName} ${socket.user.lastName}`
        });
      }
    });

    // Handle user disconnect
    socket.on('disconnect', () => {
      if (userSocketsMap.has(userId)) {
        const sockets = userSocketsMap.get(userId);
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          userSocketsMap.delete(userId);
          // Broadcast offline status
          socket.broadcast.emit('user:status', {
            userId,
            status: 'OFFLINE',
            lastSeen: new Date()
          });
        }
      }
    });
  });

  ioInstance = io;
  return io;
};

export const getIO = () => {
  return ioInstance;
};

export const isUserOnline = (userId) => {
  return userSocketsMap.has(userId) && userSocketsMap.get(userId).size > 0;
};

export const getOnlineUsersList = () => {
  return Array.from(userSocketsMap.keys());
};

export const emitToConversation = (conversationId, event, data) => {
  if (ioInstance) {
    ioInstance.to(`conv_${conversationId}`).emit(event, data);
  }
};

export const emitToUser = (userId, event, data) => {
  if (ioInstance && userSocketsMap.has(userId)) {
    for (const socketId of userSocketsMap.get(userId)) {
      ioInstance.to(socketId).emit(event, data);
    }
  }
};
