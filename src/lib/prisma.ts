import { PrismaClient } from "@prisma/client";
import fs from "fs";
import os from "os";
import path from "path";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  walInitialized: boolean | undefined;
};

/**
 * Resolve SQLite database URL cleanly across both local dev and read-only serverless (Vercel).
 * On Vercel, `/var/task/prisma/dev.db` is read-only, so we copy it once to `/tmp/biztech-dev.db`
 * so reads and temporary client-demo writes (cart, login, video demo, WhatsApp bot) both work.
 */
function resolveSqliteUrl(): string {
  const bundledDb = path.join(process.cwd(), "prisma", "dev.db");
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

  let isReadOnly = isServerless;
  if (!isReadOnly && fs.existsSync(bundledDb)) {
    try {
      fs.accessSync(bundledDb, fs.constants.W_OK);
    } catch {
      isReadOnly = true;
    }
  }

  if (isReadOnly && fs.existsSync(bundledDb)) {
    const tmpDb = path.join(os.tmpdir(), "biztech-dev.db");
    if (!fs.existsSync(tmpDb)) {
      fs.copyFileSync(bundledDb, tmpDb);
    }
    return `file:${tmpDb}`;
  }

  return `file:${bundledDb}`;
}

const resolvedUrl =
  typeof window === "undefined" ? resolveSqliteUrl() : "file:./dev.db";

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: resolvedUrl,
      },
    },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

globalForPrisma.prisma = prisma;

// High-Performance SQLite Engine Tuning
if (typeof window === "undefined" && !globalForPrisma.walInitialized) {
  globalForPrisma.walInitialized = true;
  Promise.resolve().then(async () => {
    try {
      await prisma.$queryRawUnsafe(`PRAGMA journal_mode = WAL;`);
      await prisma.$queryRawUnsafe(`PRAGMA synchronous = NORMAL;`);
      await prisma.$queryRawUnsafe(`PRAGMA cache_size = -64000;`);
      await prisma.$queryRawUnsafe(`PRAGMA busy_timeout = 5000;`);
      await prisma.$queryRawUnsafe(`PRAGMA temp_store = MEMORY;`);
      await prisma.$queryRawUnsafe(`PRAGMA foreign_keys = ON;`);
    } catch {
      // Safe fallback on restricted environments
    }
  });
}

export default prisma;
