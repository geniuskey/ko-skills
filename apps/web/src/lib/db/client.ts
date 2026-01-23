/**
 * Prisma Client Singleton
 *
 * Used only in dynamic mode for SQLite database access.
 * In static mode, this module is not loaded.
 */

import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Prevent multiple Prisma Client instances in development
export const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

export default prisma;
