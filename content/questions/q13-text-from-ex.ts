import type { Question } from '@/lib/quiz/types'

export const q13: Question = {
  id: 'q13',
  category: 'reaction',
  prompt: 'A text from an ex says only "hey." It’s 11pm. You:',
  options: [
    {
      id: 'a',
      label: 'Screenshot. Send to three people. Do not respond. The committee will deliberate.',
      delta: { introspection: 2, intellect: 2, mischief: 1, cynicism: 1 },
    },
    {
      id: 'b',
      label: 'Reply "hey" back. Whatever happens happens. I am chaotic and tired.',
      delta: { chaos: 3, whimsy: 1, introspection: -1, cynicism: -1 },
    },
    {
      id: 'c',
      label: 'Block. The vibe is no. The vibe will remain no. Goodnight.',
      delta: { cynicism: 3, vanity: 2, aggression: 2, loyalty: -1 },
    },
    {
      id: 'd',
      label: 'Stare at it. Lock the phone. Open it again. Repeat for 90 minutes.',
      delta: { introspection: 3, empathy: 2, cynicism: 1 },
    },
  ],
}
