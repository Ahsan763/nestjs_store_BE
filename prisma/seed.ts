/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Admin@123', 10);

  // admin user
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@example.com',
      password,
      role: Role.ADMIN,
    },
  });

  // categories
  const cat = await prisma.category.create({
    data: { name: 'Electronics', slug: 'electronics' },
  });

  // product + images
  await prisma.product.create({
    data: {
      title: 'Sample Phone',
      slug: 'sample-phone',
      description: 'Demo product',
      price: 29999.0,
      stock: 25,
      categoryId: cat.id,
      images: {
        create: [
          { url: 'https://via.placeholder.com/600', isPrimary: true },
          { url: 'https://via.placeholder.com/600?2' },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    console.log('Seeded.');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
