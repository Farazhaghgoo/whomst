import type { Question } from '@/lib/quiz/types'

export const q11: Question = {
  id: 'q11',
  category: 'scenario',
  prompt: '$500 lands in your account by mistake. The bank won’t notice for a week. You:',
  options: [
    {
      id: 'a',
      label: 'Report it immediately. It isn’t mine. The math is simple.',
      delta: { loyalty: 3, intellect: 2, materialism: -2, cynicism: -2, empathy: 2 },
    },
    {
      id: 'b',
      label: 'Use it on something I needed and wouldn’t have bought. Pay it back if asked.',
      delta: { intellect: 2, materialism: 2, mischief: 1, cynicism: 1, introspection: 1 },
    },
    {
      id: 'c',
      label: 'Spend it entirely on people I love. Disappear it on purpose.',
      delta: { empathy: 3, loyalty: 3, whimsy: 2, materialism: -1, vanity: -1 },
    },
    {
      id: 'd',
      label: 'It’s mine now. The universe doesn’t make mistakes, only deliveries.',
      delta: { vanity: 3, materialism: 3, cynicism: 2, mischief: 2, loyalty: -2 },
    },
  ],
}
