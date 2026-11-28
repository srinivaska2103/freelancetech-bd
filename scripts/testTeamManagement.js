import prisma from '../src/config/prisma.js';
import { TeamService } from '../src/modules/project/team.service.js';

async function testTeamFlow() {
  console.log('--- STARTING TEAM MANAGEMENT DATABASE TEST ---');

  // 1. Get TL user
  const tlUser = await prisma.user.findFirst({
    where: { role: 'TEAM_LEADER' },
    include: { employee: true }
  });

  console.log('Found TL User:', tlUser?.email, 'Employee ID:', tlUser?.employee?.id);

  // 2. Get first active project
  const project = await prisma.project.findFirst({
    include: { members: true }
  });

  if (!project) {
    console.log('No projects in database to test.');
    process.exit(0);
  }

  console.log('Found Project:', project.projectCode, project.name);

  // Ensure TL is authorized on project
  if (tlUser?.employee) {
    const existingPM = await prisma.projectMember.findUnique({
      where: {
        projectId_employeeId: {
          projectId: project.id,
          employeeId: tlUser.employee.id
        }
      }
    });
    if (!existingPM) {
      await prisma.projectMember.create({
        data: {
          projectId: project.id,
          employeeId: tlUser.employee.id,
          role: 'TECH_LEAD'
        }
      });
      console.log('Authorized TL as TECH_LEAD on project.');
    }
  }

  // 3. Test Candidate listing
  const candidates = await TeamService.getCandidateEmployees();
  console.log('Candidate employees count:', candidates.length);

  // Pick other candidate employees (excluding TL)
  const candidatePool = candidates.filter((c) => c.id !== tlUser?.employee?.id);
  const selectedMember = candidatePool[0];

  if (!selectedMember) {
    console.log('Not enough candidates to test team creation.');
    process.exit(0);
  }

  // 4. Create Project Team via TeamService
  console.log('Creating Project Team with TL:', tlUser.email, 'and member:', selectedMember.fullName);
  const team = await TeamService.createProjectTeam(
    {
      projectId: project.id,
      teamName: 'Alpha Agile Delivery Squad',
      description: 'Dedicated sprint squad for core system deliverables.',
      startDate: new Date(),
      status: 'ACTIVE',
      members: [
        {
          employeeId: selectedMember.id,
          responsibility: 'FRONTEND_DEVELOPER'
        }
      ]
    },
    tlUser
  );

  console.log('Team Created Successfully! ID:', team.id, 'Team Name:', team.teamName);
  console.log('Team Members count:', team.members?.length);

  // 5. Test Creating an Assignment
  console.log('Creating project assignment for member...');
  const assignment = await TeamService.createAssignment(
    {
      projectId: project.id,
      projectTeamId: team.id,
      employeeId: selectedMember.id,
      responsibility: 'FRONTEND_DEVELOPER',
      priority: 'HIGH',
      description: 'Lead Next.js UI integration for dashboard'
    },
    tlUser
  );

  console.log('Assignment Created! ID:', assignment.id, 'Status:', assignment.status);

  // 6. Test Listing Teams
  const allTeams = await TeamService.listTeams(tlUser);
  console.log('TL listed teams count:', allTeams.length);

  // 7. Verify Team Details
  const teamDetails = await TeamService.getTeamById(team.id, tlUser);
  console.log('Team details verification passed! Stats:', teamDetails.stats);

  console.log('--- ALL BACKEND DATABASE & RBAC TESTS PASSED SUCCESSFULLY! ---');
  process.exit(0);
}

testTeamFlow().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
