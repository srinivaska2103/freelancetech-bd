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

  const disconnectTimers = new Map();

  io.on('connection', (socket) => {
    const userId = socket.user.id;

    // Cancel pending offline grace timer on reconnect/refresh
    if (disconnectTimers.has(userId)) {
      clearTimeout(disconnectTimers.get(userId));
      disconnectTimers.delete(userId);
    }

    // Track active connection
    if (!userSocketsMap.has(userId)) {
      userSocketsMap.set(userId, new Set());
    }
    userSocketsMap.get(userId).add(socket.id);

    // Send the currently connected online user IDs to this connected socket
    socket.emit('users:online', Array.from(userSocketsMap.keys()));

    socket.on('users:get', () => {
      socket.emit('users:online', Array.from(userSocketsMap.keys()));
    });

    // Broadcast online status to others
    socket.broadcast.emit('user:status', {
      userId,
      status: 'ONLINE',
      lastSeen: new Date()
    });

    // Join personal user room and company room for isolated multi-device sync
    socket.join(`user_${userId}`);
    if (socket.user.companyId) {
      socket.join(`company_${socket.user.companyId}`);
    }

    // Auto-join all authorized conversation rooms for global real-time sync
    prisma.conversationMember
      .findMany({
        where: {
          userId,
          conversation: socket.user.companyId ? { companyId: socket.user.companyId } : undefined
        },
        select: { conversationId: true }
      })
      .then((memberships) => {
        for (const m of memberships) {
          socket.join(`conv_${m.conversationId}`);
        }
      })
      .catch((err) => {
        console.error('[Socket] Auto-join conversations error:', err.message);
      });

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

    // Real-time delivery & seen receipt events
    socket.on('message:delivered', ({ conversationId, messageId }) => {
      if (conversationId && messageId) {
        socket.to(`conv_${conversationId}`).emit('message:status', {
          conversationId,
          messageId,
          userId: socket.user.id,
          status: 'DELIVERED',
          timestamp: new Date()
        });
      }
    });

    socket.on('message:seen', async ({ conversationId, messageIds }) => {
      if (conversationId && Array.isArray(messageIds) && messageIds.length > 0) {
        const now = new Date();
        // Persist lastReadAt in PostgreSQL so read receipts survive page refresh
        prisma.conversationMember
          .updateMany({
            where: { conversationId, userId: socket.user.id },
            data: { lastReadAt: now }
          })
          .catch(() => {});

        socket.to(`conv_${conversationId}`).emit('message:status', {
          conversationId,
          messageIds,
          userId: socket.user.id,
          userName: `${socket.user.firstName} ${socket.user.lastName}`,
          status: 'SEEN',
          timestamp: now
        });
      }
    });

    // Handle user disconnect with 4s grace period for page refreshes
    socket.on('disconnect', () => {
      if (userSocketsMap.has(userId)) {
        const sockets = userSocketsMap.get(userId);
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          userSocketsMap.delete(userId);
          const timer = setTimeout(() => {
            if (!userSocketsMap.has(userId) || userSocketsMap.get(userId).size === 0) {
              io.emit('user:status', {
                userId,
                status: 'OFFLINE',
                lastSeen: new Date()
              });
            }
            disconnectTimers.delete(userId);
          }, 4000);
          disconnectTimers.set(userId, timer);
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
