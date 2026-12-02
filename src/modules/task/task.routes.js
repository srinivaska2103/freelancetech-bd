import { Router } from 'express';
import { TaskController } from './task.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// View Tasks: All authenticated users
router.get('/', TaskController.listTasks);
router.get('/:id', TaskController.getTaskById);

// Create Task: CEO, ADMIN, PROJECT_MANAGER, TEAM_LEADER
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TaskController.createTask
);

// Update Task: All team members & managers (status updates, notes, hours)
router.put('/:id', TaskController.updateTask);
router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TaskController.deleteTask
);
router.post('/:id/lifecycle', TaskController.transitionLifecycle);

// Comments: All authenticated staff can comment
router.post('/:id/comments', TaskController.addComment);

export default router;

