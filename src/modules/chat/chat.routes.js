import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { authenticate } from '../../middleware/auth.middleware.js';
import { ChatController } from './chat.controller.js';

const router = Router();

// Configure storage for chat uploads
const uploadDir = 'uploads/chat';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `chat-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Protect all chat routes
router.use(authenticate);

// Conversations
router.get('/conversations', ChatController.getConversations);
router.post('/conversations/direct', ChatController.getOrCreateDirect);
router.post('/conversations/group', ChatController.createGroup);
router.get('/conversations/:id', ChatController.getConversation);
router.put('/conversations/:id', ChatController.updateConversation);
router.delete('/conversations/:id', ChatController.deleteConversation);
router.post('/conversations/:id/clear', ChatController.clearConversation);
router.get('/conversations/:id/messages', ChatController.getMessages);
router.post('/conversations/:id/messages', ChatController.sendMessage);
router.post('/conversations/:id/read', ChatController.markAsRead);
router.get('/conversations/:id/media', ChatController.getSharedMedia);
router.post('/conversations/:id/pin/:messageId', ChatController.togglePin);

// Messages
router.put('/messages/:messageId', ChatController.editMessage);
router.delete('/messages/:messageId', ChatController.deleteMessage);
router.post('/messages/:messageId/reaction', ChatController.toggleReaction);

// Contacts & Search
router.get('/contacts', ChatController.searchContacts);

// File & Audio Upload
router.post('/upload', upload.single('file'), ChatController.uploadAttachment);

export default router;
