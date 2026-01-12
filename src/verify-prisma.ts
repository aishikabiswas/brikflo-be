
import { PrismaClient } from '@prisma/client';

async function main() {
    try {
        console.log('Instantiating PrismaClient...');
        const prisma = new PrismaClient();
        console.log('PrismaClient instantiated successfully.');
        await prisma.$disconnect();
    } catch (e) {
        console.error('Error instantiating PrismaClient:', e);
        process.exit(1);
    }
}

main();
