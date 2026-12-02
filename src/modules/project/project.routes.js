import { Router } from 'express';
import { ProjectController } from './project.controller.js';
import { TeamController } from './team.controller.js';
import { authenticate } from '../../middleware/auth.middleware.js';
import { authorizeRoles } from '../../middleware/role.middleware.js';
import { upload } from '../../middleware/upload.middleware.js';
import { UserRoles } from '../../utils/constants.js';

const router = Router();

router.use(authenticate);

// -------------------------------------------------------------
// PROJECT TEAMS & ASSIGNMENTS (TL, PM, CEO, Admin)
// -------------------------------------------------------------

// Get authorized projects for team creation/assignment
router.get(
  '/teams/authorized-projects',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.getAuthorizedProjects
);

// Get available candidates with workload stats
router.get(
  '/teams/candidates',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.getCandidateEmployees
);

// Create Project Team: TL, PM, CEO
router.post(
  '/teams',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.createProjectTeam
);

// List Project Teams: Authenticated users (filtered by role)
router.get('/teams', TeamController.listTeams);

// Team Leaders & Project assignments (PM, CEO, Admin)
router.get(
  '/teams/leaders',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.getTeamLeaders
);
router.post(
  '/teams/assign-leader',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  TeamController.assignProjectToTeamLeader
);

// Get Single Team Details: Authenticated users (with RBAC verification)
router.get('/teams/:id', TeamController.getTeamById);

// Update Team: TL, PM, CEO
router.put(
  '/teams/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.updateTeam
);

// Delete Team: TL, PM, CEO
router.delete(
  '/teams/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.deleteTeam
);

// Add Member to Team: TL, PM, CEO
router.post(
  '/teams/:id/members',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.addTeamMember
);

// Update Team Member Responsibility: TL, PM, CEO
router.patch(
  '/teams/:id/members/:memberId',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.updateTeamMember
);

// Remove Member from Team: TL, PM, CEO
router.delete(
  '/teams/:id/members/:memberId',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.removeTeamMember
);

// Employee Availability & Assignment Validation
router.get(
  '/availability',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.getEmployeesAvailability
);
router.post(
  '/assignments/validate',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.validateAssignment
);
router.get(
  '/assignments/history',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.HR_MANAGER, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.getAssignmentHistory
);

// Project Assignments
router.get('/assignments', TeamController.listAssignments);
router.post(
  '/assignments',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.createAssignment
);
router.get('/assignments/:id', TeamController.getAssignmentById);
router.put(
  '/assignments/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.updateAssignment
);
router.delete(
  '/assignments/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  TeamController.deleteAssignment
);


// View Projects: All authenticated personnel
router.get(
  '/',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.listProjects
);

// Get Project Overview Statistics
router.get(
  '/stats',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.getProjectStats
);

// Calendar Events across projects
router.get(
  '/calendar',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.getCalendarEvents
);

// Milestones list across projects
router.get(
  '/milestones',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.listMilestones
);

// Documents list across projects
router.get(
  '/documents',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.listDocuments
);

// Tasks alias across projects
router.get(
  '/tasks',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  (req, res, next) => {
    import('../task/task.controller.js')
      .then(({ TaskController }) => TaskController.listTasks(req, res, next))
      .catch(next);
  }
);

router.get(
  '/:id',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.getProjectById
);

// List Project Members
router.get(
  '/:id/members',
  authorizeRoles(
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.FINANCE_MANAGER,
    UserRoles.EMPLOYEE
  ),
  ProjectController.getMembers
);

// Create Project: CEO, PROJECT_MANAGER, TEAM_LEADER
router.post(
  '/',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  ProjectController.createProject
);

// Update Project: CEO, PROJECT_MANAGER, TEAM_LEADER
router.put(
  '/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  ProjectController.updateProject
);

// Assign Member to Project: CEO, PROJECT_MANAGER
router.post(
  '/:id/members',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  ProjectController.addMember
);

// Create Milestone: CEO, PROJECT_MANAGER
router.post(
  '/:id/milestones',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER),
  ProjectController.addMilestone
);

// Update Milestone
router.patch(
  '/milestones/:id',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  ProjectController.updateMilestone
);

// Upload Project Document
router.post(
  '/:id/documents',
  authorizeRoles(UserRoles.CEO, UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  upload.single('file'),
  ProjectController.addDocument
);

// Create Task for Project: CEO, ADMIN, PROJECT_MANAGER, TEAM_LEADER
router.post(
  '/:id/tasks',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER),
  ProjectController.createTask
);

// Project Lifecycle Transition
router.post(
  '/:id/lifecycle',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER, UserRoles.TEAM_LEADER, UserRoles.EMPLOYEE),
  ProjectController.transitionLifecycle
);

// Delete Project: CEO, ADMIN, PROJECT_MANAGER
router.delete(
  '/:id',
  authorizeRoles(UserRoles.CEO, 'ADMIN', UserRoles.PROJECT_MANAGER),
  ProjectController.deleteProject
);

export default router;
