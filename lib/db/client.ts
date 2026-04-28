import { PrismaClient } from '@prisma/client'

// Prisma in serverless: keep a single client across hot reloads in dev,
// and a single client per Lambda instance in prod. Without this, every
// HMR cycle leaks connections.

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

export const prisma: PrismaClient =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
