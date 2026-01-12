"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
async function main() {
    try {
        console.log('Instantiating PrismaClient...');
        const prisma = new client_1.PrismaClient();
        console.log('PrismaClient instantiated successfully.');
        await prisma.$disconnect();
    }
    catch (e) {
        console.error('Error instantiating PrismaClient:', e);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=verify-prisma.js.map