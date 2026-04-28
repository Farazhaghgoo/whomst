import type { Question } from '@/lib/quiz/types'

export const q16: Question = {
  id: 'q16',
  category: 'reaction',
  prompt: 'You post something and it gets way more attention than you expected. Honestly:',
  options: [
    {
      id: 'a',
      label: 'I\'m deleting it. I am not equipped for this amount of eyes on me.',
      delta: { cynicism: 2, introspection: 3, vanity: -2, chaos: -2 },
    },
    {
      id: 'b',
      label: 'I immediately post three follow-ups to capitalize.',
      delta: { vanity: 3, chaos: 2, materialism: 2, mischief: 2 },
    },
    {
      id: 'c',
      label: 'I screenshot it and quietly send it to exactly one person who doubted me.',
      delta: { mischief: 3, vanity: 2, cynicism: 2, loyalty: 1 },
    },
    {
      id: 'd',
      label: 'I turn off notifications and go lie down.',
      delta: { introspection: 3, weirdness: 2, cynicism: 1, chaos: -1 },
    },
  ],
}
