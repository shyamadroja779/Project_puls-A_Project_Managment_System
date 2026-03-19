import { PrismaClient } from "@prisma/client"
import bcrypt from "bcrypt";
import "dotenv/config";

const prisma = new PrismaClient();
dotenv();
async function main() {
    const password = await bcrypt.hash("1234", 10);

    await prisma.admin.create({
        data: {
            email: "admin@test.com",
            password: password,
            role: "ADMIN"
        }
    });
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());