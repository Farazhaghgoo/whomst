import type { Question } from '@/lib/quiz/types'

export const q08: Question = {
  id: 'q08',
  category: 'scenario',
  prompt: 'A stranger starts crying near you on public transit. You:',
  options: [
    {
      id: 'a',
      label: 'Offer a tissue. Say nothing. They’ll know.',
      delta: { empathy: 3, introspection: 2, loyalty: 1 },
    },
    {
      id: 'b',
      label: 'Quietly wonder what happened. Construct three theories. Do not share them.',
      delta: { introspection: 3, intellect: 2, cynicism: 1 },
    },
    {
      id: 'c',
      label: 'Sit closer. Become the emotional support stranger. We are in this together now.',
      delta: { whimsy: 2, empathy: 3, weirdness: 1, loyalty: 1 },
    },
    {
      id: 'd',
      label: 'Get off at the next stop, even if it’s wrong. The vibes are too much.',
      delta: { chaos: 1, cynicism: 2, introspection: -1, empathy: -1 },
    },
  ],
}
