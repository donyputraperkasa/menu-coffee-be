import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const adminPass = await bcrypt.hash('admin123', 10);
    const kasirPass = await bcrypt.hash('kasir123', 10);

    await prisma.user.upsert({
        where: { email: 'admin@coffee.local' },
        update: {},
        create: {
        name: 'Admin',
        email: 'admin@mail.com',
        password: adminPass,
        role: 'ADMIN',
        },
    });

    await prisma.user.upsert({
        where: { email: 'kasir@coffee.local' },
        update: {},
        create: {
        name: 'Kasir',
        email: 'kasir@mail.com',
        password: kasirPass,
        role: 'KASIR',
        },
    });

    const cat = await prisma.category.upsert({
        where: { name: 'Kopi' },
        update: {},
        create: { name: 'Kopi' },
    });

    await prisma.menu.createMany({
        data: [
        { name: 'Espresso', price: 15000, categoryId: cat.id },
        { name: 'Latte', price: 20000, categoryId: cat.id },
        ],
    });

    console.log('seed selesai');
    }

    main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });