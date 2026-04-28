// Helpers for reading character stat counts. Gracefully returns null if the
// database is unavailable so the result page still renders without a DB.

import { prisma } from './client'

export type CharacterStats = {
  count: number
  totalCount: number
  /** 0–1 share of all quiz completions that resulted in this character. */
  share: number
}

export async function getCharacterStats(
  characterId: string,
): Promise<CharacterStats | null> {
  try {
    const [charStat, aggregate] = await Promise.all([
      prisma.characterStat.findUnique({ where: { characterId } }),
      prisma.characterStat.aggregate({ _sum: { count: true } }),
    ])

    const count = charStat?.count ?? 0
    const totalCount = aggregate._sum.count ?? 0

    if (totalCount === 0) return null

    return {
      count,
      totalCount,
      share: count / totalCount,
    }
  } catch {
    return null
  }
}
