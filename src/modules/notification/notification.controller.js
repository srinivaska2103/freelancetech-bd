import { NotificationService } from './notification.service.js';

export class NotificationController {
  /**
   * GET /api/v1/notifications
   */
  static async listUserNotifications(req, res, next) {
    try {
      const { page, limit, isRead } = req.query;
      const result = await NotificationService.listUserNotifications(req.user?.id, { page, limit, isRead });
      return res.status(200).json({ success: true, data: result.notifications, unreadCount: result.unreadCount, pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/notifications/:id/read
   */
  static async markAsRead(req, res, next) {
    try {
      const { id } = req.params;
      await NotificationService.markAsRead(id, req.user?.id);
      return res.status(200).json({ success: true, message: 'Notification marked as read.' });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/notifications/read-all
   */
  static async markAllAsRead(req, res, next) {
    try {
      await NotificationService.markAllAsRead(req.user?.id);
      return res.status(200).json({ success: true, message: 'All notifications marked as read.' });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/notifications/announcements
   */
  static async listAnnouncements(req, res, next) {
    try {
      const announcements = await NotificationService.listAnnouncements();
      return res.status(200).json({ success: true, data: announcements });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/notifications/announcements
   */
  static async broadcastAnnouncement(req, res, next) {
    try {
      const { title, content, message, priority, audience } = req.body;
      const announcementTitle = title ? title.trim() : '';
      const announcementContent = (content || message || '').trim();

      if (!announcementTitle || !announcementContent) {
        return res.status(400).json({ success: false, message: 'Title and content are required.' });
      }
      const announcement = await NotificationService.broadcastAnnouncement({
        title: announcementTitle,
        content: announcementContent,
        priority,
        audience,
        createdById: req.user?.id
      });
      return res.status(201).json({
        success: true,
        message: 'Announcement broadcasted to all users via in-app notification and email.',
        data: announcement
      });
    } catch (error) {
      next(error);
    }
  }
}

