import { TeamService } from './team.service.js';

export class TeamController {
  static async getAuthorizedProjects(req, res, next) {
    try {
      const projects = await TeamService.getAuthorizedProjects(req.user);
      res.json({ success: true, data: projects });
    } catch (err) {
      next(err);
    }
  }

  static async getCandidateEmployees(req, res, next) {
    try {
      const candidates = await TeamService.getCandidateEmployees();
      res.json({ success: true, data: candidates });
    } catch (err) {
      next(err);
    }
  }

  static async createProjectTeam(req, res, next) {
    try {
      const team = await TeamService.createProjectTeam(req.body, req.user);
      res.status(201).json({ success: true, data: team, message: 'Project Team created successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async listTeams(req, res, next) {
    try {
      const teams = await TeamService.listTeams(req.user, req.query);
      res.json({ success: true, data: teams });
    } catch (err) {
      next(err);
    }
  }

  static async getTeamLeaders(req, res, next) {
    try {
      const teamLeaders = await TeamService.getTeamLeaders(req.user);
      res.json({ success: true, data: teamLeaders });
    } catch (err) {
      next(err);
    }
  }

  static async assignProjectToTeamLeader(req, res, next) {
    try {
      const result = await TeamService.assignProjectToTeamLeader(req.body, req.user);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  static async getTeamById(req, res, next) {
    try {
      const team = await TeamService.getTeamById(req.params.id, req.user);
      res.json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  }

  static async updateTeam(req, res, next) {
    try {
      const team = await TeamService.updateTeam(req.params.id, req.body, req.user);
      res.json({ success: true, data: team, message: 'Project Team updated successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async deleteTeam(req, res, next) {
    try {
      const result = await TeamService.deleteTeam(req.params.id, req.user);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  static async addTeamMember(req, res, next) {
    try {
      const team = await TeamService.addTeamMember(req.params.id, req.body, req.user);
      res.status(201).json({ success: true, data: team, message: 'Team member added successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async updateTeamMember(req, res, next) {
    try {
      const member = await TeamService.updateTeamMember(req.params.id, req.params.memberId, req.body, req.user);
      res.json({ success: true, data: member, message: 'Team member updated successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async removeTeamMember(req, res, next) {
    try {
      const result = await TeamService.removeTeamMember(req.params.id, req.params.memberId, req.user);
      res.json({ success: true, message: result.message });
    } catch (err) {
      next(err);
    }
  }

  // Project Assignments
  static async createAssignment(req, res, next) {
    try {
      const assignment = await TeamService.createAssignment(req.body, req.user);
      res.status(201).json({ success: true, data: assignment, message: 'Project assigned to employee successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async listAssignments(req, res, next) {
    try {
      const assignments = await TeamService.listAssignments(req.user, req.query);
      res.json({ success: true, data: assignments });
    } catch (err) {
      next(err);
    }
  }

  static async getAssignmentById(req, res, next) {
    try {
      const assignment = await TeamService.getAssignmentById(req.params.id, req.user);
      res.json({ success: true, data: assignment });
    } catch (err) {
      next(err);
    }
  }

  static async updateAssignment(req, res, next) {
    try {
      const assignment = await TeamService.updateAssignment(req.params.id, req.body, req.user);
      res.json({ success: true, data: assignment, message: 'Assignment updated successfully.' });
    } catch (err) {
      next(err);
    }
  }

  static async deleteAssignment(req, res, next) {
    try {
      const result = await TeamService.deleteAssignment(req.params.id, req.user);
      res.json({ success: true, message: result.message });
    } catch (err) {
      next(err);
    }
  }
}
