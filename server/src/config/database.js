import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "./env.js";

// Create PostgreSQL adapter
const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

// Create one Prisma Client instance
export const prisma = new PrismaClient({
  adapter,
});