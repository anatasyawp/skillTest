import { PrismaClient, Role, EmployeeStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password', 10);

  // Clear existing records to ensure fresh, consistent state
  await prisma.attendance.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.user.deleteMany();

  // 1. Primary Demo HRD Admin (hrd@gmail.com)
  await prisma.user.create({
    data: {
      email: 'hrd@gmail.com',
      passwordHash,
      role: Role.HRD_ADMIN,
      isActive: true,
      employee: {
        create: {
          employeeCode: '3171011205900001',
          fullName: 'Rina Kusuma',
          department: 'Human Resources',
          position: 'HRD Manager',
          phone: '081234567890',
          status: EmployeeStatus.ACTIVE,
        },
      },
    },
  });

  // 2. Primary Demo Employee (kuronami@gmail.com)
  await prisma.user.create({
    data: {
      email: 'kuronami@gmail.com',
      passwordHash,
      role: Role.EMPLOYEE,
      isActive: true,
      employee: {
        create: {
          employeeCode: '3171022008950002',
          fullName: 'Kuronami',
          department: 'Engineering',
          position: 'Software Engineer',
          phone: '081298765432',
          status: EmployeeStatus.ACTIVE,
        },
      },
    },
  });

  // 3. Alternative HRD Admin (hrd@company.local)
  await prisma.user.create({
    data: {
      email: 'hrd@company.local',
      passwordHash,
      role: Role.HRD_ADMIN,
      isActive: true,
      employee: {
        create: {
          employeeCode: 'HRD-001',
          fullName: 'Rina Kusuma (Admin)',
          department: 'Human Resources',
          position: 'HRD Manager',
          phone: '081234567891',
          status: EmployeeStatus.ACTIVE,
        },
      },
    },
  });

  // 4. Sample Employees
  const sampleEmployees = [
    {
      email: 'budi.santoso@company.local',
      employeeCode: 'EMP-001',
      fullName: 'Budi Santoso',
      department: 'Engineering',
      position: 'Backend Developer',
      phone: '081298765431',
    },
    {
      email: 'siti.rahma@company.local',
      employeeCode: 'EMP-002',
      fullName: 'Siti Rahma',
      department: 'Engineering',
      position: 'Frontend Developer',
      phone: '081298765432',
    },
    {
      email: 'andi.wijaya@company.local',
      employeeCode: 'EMP-003',
      fullName: 'Andi Wijaya',
      department: 'Product',
      position: 'Product Designer',
      phone: '081298765433',
    },
  ];

  for (const emp of sampleEmployees) {
    await prisma.user.create({
      data: {
        email: emp.email,
        passwordHash,
        role: Role.EMPLOYEE,
        isActive: true,
        employee: {
          create: {
            employeeCode: emp.employeeCode,
            fullName: emp.fullName,
            department: emp.department,
            position: emp.position,
            phone: emp.phone,
            status: EmployeeStatus.ACTIVE,
          },
        },
      },
    });
  }

  console.log(
    'Seed completed: DB initialized with HRD Admin (hrd@gmail.com, hrd@company.local) and Employees (kuronami@gmail.com, budi.santoso@company.local, siti.rahma@company.local, andi.wijaya@company.local), password: password.',
  );
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
