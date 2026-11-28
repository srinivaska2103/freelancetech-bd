import prisma from '../config/prisma.js';

async function main() {
  const users = await prisma.user.findMany({ select: { id: true, email: true, role: true } });
  console.log('Users count:', users.length);
  console.log('Users:', users);
  const projects = await prisma.project.count();
  const tasks = await prisma.task.count();
  const departments = await prisma.department.count();
  const clients = await prisma.client.count();
  console.log({ projects, tasks, departments, clients });
}

main().catch(console.error).finally(() => prisma.$disconnect());
