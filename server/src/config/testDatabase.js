import { prisma } from "./database.js";

async function testDatabase() {
  try {
    const result = await prisma.$queryRaw`
      SELECT current_database() AS database;
    `;

    console.log("Database connection successful!");
    console.log("Connected database:", result[0].database);
  } catch (error) {
    console.error("Database connection failed!");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();