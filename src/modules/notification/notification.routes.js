import { Router } from 'express';
import { NotificationController } from './notification.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// Notification list & read/unread operations for current user
router.get('/', NotificationController.listUserNotifications);
router.patch('/read-all', NotificationController.markAllAsRead);
router.patch('/:id/read', NotificationController.markAsRead);

// Announcements (All authenticated users can list)
router.get('/announcements', NotificationController.listAnnouncements);

// Broadcast company announcement (CEO, HR_MANAGER)
router.post(
  '/announcements',
  authorizeRoles(UserRoles.CEO, UserRoles.HR_MANAGER),
  NotificationController.broadcastAnnouncement
);

export default router;

