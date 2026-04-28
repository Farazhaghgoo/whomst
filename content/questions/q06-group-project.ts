import type { Question } from '@/lib/quiz/types'

export const q06: Question = {
  id: 'q06',
  category: 'scenario',
  prompt: 'You’re assigned to a group project with strangers. You:',
  options: [
    {
      id: 'a',
      label: 'Make a Google Doc within four minutes. Lead with kindness. Quietly do most of it.',
      delta: { loyalty: 2, intellect: 2, empathy: 2, introspection: 1 },
    },
    {
      id: 'b',
      label: 'Wait. Watch. Diagnose the group. Strike when useful.',
      delta: { introspection: 3, intellect: 2, mischief: 1, cynicism: 1 },
    },
    {
      id: 'c',
      label: 'Become the loud one. It’s for everyone’s benefit.',
      delta: { vanity: 2, chaos: 2, aggression: 1, mischief: 1 },
    },
    {
      id: 'd',
      label: 'Vanish. Resurface 12 hours before deadline with something deranged but kind of brilliant.',
      delta: { chaos: 3, whimsy: 2, weirdness: 2, loyalty: -1 },
    },
  ],
}
