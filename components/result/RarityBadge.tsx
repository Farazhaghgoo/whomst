import type { Rarity } from '@/lib/quiz/types'
import { cn } from '@/lib/cn'

const LABELS: Record<Rarity, string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  legendary: 'Legendary',
  cursed: 'Cursed',
}

const STYLES: Record<Rarity, string> = {
  common: 'bg-rarity-common/15 text-rarity-common',
  uncommon: 'bg-rarity-uncommon/15 text-rarity-uncommon',
  rare: 'bg-rarity-rare/15 text-rarity-rare',
  legendary: 'bg-rarity-legendary/15 text-rarity-legendary',
  cursed: 'bg-rarity-cursed/15 text-rarity-cursed',
}

type Props = {
  rarity: Rarity
  rarityLabel?: string | undefined // optional override, e.g., "Only 0.3% of takers"
}

export function RarityBadge({ rarity, rarityLabel }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]',
        STYLES[rarity],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {rarityLabel ?? LABELS[rarity]}
    </span>
  )
}
