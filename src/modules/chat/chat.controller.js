import { ChatService } from './chat.service.js';

export class ChatController {
  static async getConversations(req, res, next) {
    try {
      const { search, filter } = req.query;
      const data = await ChatService.listUserConversations(req.user.id, { search, filter });
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async getOrCreateDirect(req, res, next) {
    try {
      const { targetUserId } = req.body;
      const data = await ChatService.getOrCreateDirectConversation(req.user.id, targetUserId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async createGroup(req, res, next) {
    try {
      const { name, description, avatarUrl, memberUserIds } = req.body;
      const data = await ChatService.createGroupConversation(req.user.id, {
        name,
        description,
        avatarUrl,
        memberUserIds
      });
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async getConversation(req, res, next) {
    try {
      const { id } = req.params;
      const data = await ChatService.getConversationDetails(id, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async updateConversation(req, res, next) {
    try {
      const { id } = req.params;
      const { name, description, avatarUrl } = req.body;
      const data = await ChatService.updateConversation(id, req.user.id, { name, description, avatarUrl });
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async deleteConversation(req, res, next) {
    try {
      const { id } = req.params;
      const data = await ChatService.deleteConversation(id, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async clearConversation(req, res, next) {
    try {
      const { id } = req.params;
      const data = await ChatService.clearConversationMessages(id, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async getMessages(req, res, next) {
    try {
      const { id } = req.params;
      const { cursor, limit } = req.query;
      const data = await ChatService.getConversationMessages(id, req.user.id, { cursor, limit });
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async sendMessage(req, res, next) {
    try {
      const { id } = req.params;
      const { content, messageType, replyToId, attachments } = req.body;
      const data = await ChatService.sendMessage(req.user.id, {
        conversationId: id,
        content,
        messageType,
        replyToId,
        attachments
      });
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async markAsRead(req, res, next) {
    try {
      const { id } = req.params;
      const data = await ChatService.markConversationAsRead(id, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async toggleReaction(req, res, next) {
    try {
      const { messageId } = req.params;
      const { emoji } = req.body;
      const data = await ChatService.toggleReaction(messageId, req.user.id, emoji);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async togglePin(req, res, next) {
    try {
      const { id, messageId } = req.params;
      const data = await ChatService.togglePinMessage(id, messageId, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async editMessage(req, res, next) {
    try {
      const { messageId } = req.params;
      const { content } = req.body;
      const data = await ChatService.editMessage(messageId, req.user.id, content);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async deleteMessage(req, res, next) {
    try {
      const { messageId } = req.params;
      const data = await ChatService.deleteMessage(messageId, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async searchContacts(req, res, next) {
    try {
      const { q } = req.query;
      const data = await ChatService.searchContacts(req.user.id, q);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async getSharedMedia(req, res, next) {
    try {
      const { id } = req.params;
      const data = await ChatService.getSharedMedia(id, req.user.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  static async uploadAttachment(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file provided' });
      }

      const fileInfo = {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        storagePath: `/uploads/chat/${req.file.filename}`,
        duration: req.body.duration ? parseFloat(req.body.duration) : null
      };

      res.status(200).json({
        success: true,
        data: fileInfo
      });
    } catch (err) {
      next(err);
    }
  }
}
