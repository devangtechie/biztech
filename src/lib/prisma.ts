import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  walInitialized: boolean | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

globalForPrisma.prisma = prisma;

// High-Performance Engine Tuning:
// Enable SQLite Write-Ahead Logging (WAL) only when running SQLite
const isSqlite =
  !process.env.DATABASE_URL ||
  process.env.DATABASE_URL.startsWith("file:") ||
  process.env.DATABASE_URL.includes(".db");

if (typeof window === "undefined" && !globalForPrisma.walInitialized && isSqlite) {
  globalForPrisma.walInitialized = true;
  Promise.resolve().then(async () => {
    try {
      await prisma.$queryRawUnsafe(`PRAGMA journal_mode = WAL;`);
      await prisma.$queryRawUnsafe(`PRAGMA synchronous = NORMAL;`);
      await prisma.$queryRawUnsafe(`PRAGMA cache_size = -64000;`); // 64MB in-memory cache
      await prisma.$queryRawUnsafe(`PRAGMA busy_timeout = 5000;`); // 5000ms busy timeout
      await prisma.$queryRawUnsafe(`PRAGMA temp_store = MEMORY;`);
      await prisma.$queryRawUnsafe(`PRAGMA foreign_keys = ON;`);
    } catch {
      // Ignored on non-sqlite databases
    }
  });
}

export default prisma;
