import bcrypt from 'bcrypt';
import prisma from '../config/prisma.js';
import { config } from '../config/index.js';
import { UserRoles, UserStatuses } from '../utils/constants.js';

async function bootstrapCeo() {
  console.log('--- VEXA TECH: Initializing CEO Bootstrap Check ---');

  const ceoEmail = config.bootstrapCeo.email.toLowerCase().trim();
  
  // Check if account with this email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: ceoEmail }
  });

  if (existingUser) {
    // If it exists, update role to CEO and status to ACTIVE without overwriting existing password
    const updated = await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        role: UserRoles.CEO,
        status: UserStatuses.ACTIVE
      }
    });

    // Ensure CEO has an employee record
    const emp = await prisma.employee.findUnique({
      where: { userId: updated.id }
    });

    if (!emp) {
      const empCode = 'CEO-001';
      const existingEmp = await prisma.employee.findUnique({
        where: { employeeCode: empCode }
      });

      if (!existingEmp) {
        await prisma.employee.create({
          data: {
            userId: updated.id,
            employeeCode: empCode,
            dateOfJoining: new Date()
          }
        });
      } else if (!existingEmp.userId) {
        await prisma.employee.update({
          where: { id: existingEmp.id },
          data: { userId: updated.id }
        });
      }
    }

    console.log(`✓ Existing account updated for CEO: [${updated.email}] (Role: ${updated.role}, Status: ${updated.status}). Password preserved.`);
    return;
  }

  // Create new account if not exists
  const saltRounds = 12;
  const passwordHash = await bcrypt.hash(config.bootstrapCeo.password, saltRounds);

  const newCeo = await prisma.user.create({
    data: {
      email: ceoEmail,
      passwordHash,
      firstName: config.bootstrapCeo.firstName,
      lastName: config.bootstrapCeo.lastName,
      role: UserRoles.CEO,
      status: UserStatuses.ACTIVE
    }
  });

  // Create an employee record for the CEO if not existing
  const empCode = 'CEO-001';
  const existingEmp = await prisma.employee.findUnique({
    where: { employeeCode: empCode }
  });

  if (!existingEmp) {
    await prisma.employee.create({
      data: {
        userId: newCeo.id,
        employeeCode: empCode,
        dateOfJoining: new Date()
      }
    });
  } else if (!existingEmp.userId) {
    await prisma.employee.update({
      where: { id: existingEmp.id },
      data: { userId: newCeo.id }
    });
  }

  console.log('✓ Successfully bootstrapped initial CEO account:');
  console.log(`  Email: ${newCeo.email}`);
  console.log(`  Role:  ${newCeo.role}`);
  console.log(`  ID:    ${newCeo.id}`);
  console.log('--------------------------------------------------');
}

bootstrapCeo()
  .catch((err) => {
    console.error('Error bootstrapping CEO account:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

