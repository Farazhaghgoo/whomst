import type { Question } from '@/lib/quiz/types'

// Replaced — the original "pick a house" felt aesthetic, not personal.
// New question targets actual response-to-failure patterns.
export const q07: Question = {
  id: 'q07',
  category: 'reaction',
  prompt: 'You fail at something that mattered to you. The first 24 hours, honestly:',
  options: [
    {
      id: 'a',
      label: 'I review what happened. I want to understand it. I do not move on yet.',
      delta: { introspection: 3, intellect: 3, loyalty: 1, cynicism: 1, whimsy: -1 },
    },
    {
      id: 'b',
      label: 'I tell exactly one person. I cry. I order food. I am back at it by morning.',
      delta: { empathy: 2, loyalty: 2, introspection: 2, chaos: -1, whimsy: 1 },
    },
    {
      id: 'c',
      label: 'I get loud about it. I tell the funniest version. I metabolize it as a story.',
      delta: { vanity: 2, mischief: 2, whimsy: 2, chaos: 1, introspection: -1 },
    },
    {
      id: 'd',
      label: 'I act like nothing happened. I do not bring it up. Ever.',
      delta: { cynicism: 3, vanity: 2, introspection: 1, empathy: -1, loyalty: -1 },
    },
  ],
}
