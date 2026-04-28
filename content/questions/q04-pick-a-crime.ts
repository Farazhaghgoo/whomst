import type { Question } from '@/lib/quiz/types'

export const q04: Question = {
  id: 'q04',
  category: 'pick',
  prompt: 'Pick a crime (for fun, not profit):',
  options: [
    {
      id: 'a',
      label: 'Mild forgery',
      delta: { intellect: 2, mischief: 2, vanity: 1, cynicism: 1 },
    },
    {
      id: 'b',
      label: 'Trespassing in a beautiful building',
      delta: { whimsy: 2, introspection: 2, weirdness: 1, chaos: 1 },
    },
    {
      id: 'c',
      label: 'Stealing a single grape at the supermarket',
      delta: { mischief: 3, chaos: 1, whimsy: 1, weirdness: 1 },
    },
    {
      id: 'd',
      label: 'I would frame someone else',
      delta: { cynicism: 3, intellect: 2, aggression: 2, vanity: 1, empathy: -2 },
    },
  ],
}
