import type { Question } from '@/lib/quiz/types'

export const q10: Question = {
  id: 'q10',
  category: 'pick',
  prompt: 'You get one (1) cursed superpower. Pick:',
  options: [
    {
      id: 'a',
      label: 'You always know if someone is lying, but only about food',
      delta: { intellect: 2, mischief: 2, weirdness: 2, whimsy: 1 },
    },
    {
      id: 'b',
      label: 'Plants lean toward you. Children stare. Cats commit.',
      delta: { whimsy: 3, empathy: 2, weirdness: 2 },
    },
    {
      id: 'c',
      label: 'You can read one extra paragraph of any book. Just one. Always different.',
      delta: { intellect: 3, introspection: 2, weirdness: 1 },
    },
    {
      id: 'd',
      label: 'Anything you lose, someone else finds — and they keep it. Always.',
      delta: { cynicism: 2, introspection: 2, materialism: -2, weirdness: 1 },
    },
  ],
}
