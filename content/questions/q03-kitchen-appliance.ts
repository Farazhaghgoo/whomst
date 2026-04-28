import type { Question } from '@/lib/quiz/types'

// Replaced — the appliance reincarnation question pulled cute signal but
// not real signal. New version: a small social-pressure scenario most
// people have lived through this year.
export const q03: Question = {
  id: 'q03',
  category: 'scenario',
  prompt: 'A friend cancels plans 30 minutes before. Honest first reaction:',
  options: [
    {
      id: 'a',
      label: 'Genuine relief. I get my evening back.',
      delta: { introspection: 3, cynicism: 1, loyalty: -1, chaos: -1, materialism: 1 },
    },
    {
      id: 'b',
      label: 'I’m fine. I’ll text "no worries!" within the minute. I won’t be fine.',
      delta: { empathy: 2, loyalty: 3, cynicism: 1, vanity: 1, introspection: 2 },
    },
    {
      id: 'c',
      label: 'Quietly check whether they’re really sick or whether I just lost a vote',
      delta: { intellect: 2, cynicism: 3, introspection: 2, empathy: 1, vanity: 1 },
    },
    {
      id: 'd',
      label: 'Annoyed for 6 minutes. Then I make my own night. Better, honestly.',
      delta: { chaos: 2, whimsy: 2, mischief: 1, vanity: 2, loyalty: -1, empathy: -1 },
    },
  ],
}
