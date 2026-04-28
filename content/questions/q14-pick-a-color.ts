import type { Question } from '@/lib/quiz/types'

export const q14: Question = {
  id: 'q14',
  category: 'pick',
  prompt: 'Pick a vibe and don’t overthink it:',
  options: [
    {
      id: 'a',
      label: 'A library at sundown. Dust visible in a beam of light.',
      delta: { introspection: 3, intellect: 2, whimsy: 1, weirdness: 1 },
    },
    {
      id: 'b',
      label: 'The kettle just clicked. Outside it’s raining. Everyone’s warm.',
      delta: { empathy: 3, whimsy: 2, loyalty: 1 },
    },
    {
      id: 'c',
      label: 'A long road. No reason. Going anyway.',
      delta: { loyalty: 2, whimsy: 2, chaos: 2, introspection: 1 },
    },
    {
      id: 'd',
      label: 'A 3AM kitchen. One light on. You don’t remember coming in.',
      delta: { weirdness: 3, introspection: 2, chaos: 1 },
    },
  ],
}
