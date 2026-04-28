import type { Question } from '@/lib/quiz/types'

export const q17: Question = {
  id: 'q17',
  category: 'scenario',
  prompt: 'Someone in your group is talking about your friend behind their back. You:',
  options: [
    {
      id: 'a',
      label: 'Pull my friend aside privately. They need to know, and they deserve to hear it from me.',
      delta: { loyalty: 3, empathy: 3, cynicism: 1, chaos: -1 },
    },
    {
      id: 'b',
      label: 'Address it loudly and directly in front of everyone right now.',
      delta: { loyalty: 3, aggression: 3, chaos: 2, mischief: 1 },
    },
    {
      id: 'c',
      label: 'Clock who\'s talking. File it. Say nothing yet. I\'m building a picture.',
      delta: { intellect: 2, cynicism: 3, mischief: 2, loyalty: 1 },
    },
    {
      id: 'd',
      label: 'Send a very specific, extremely pointed meme to the group chat.',
      delta: { mischief: 3, whimsy: 2, loyalty: 2, chaos: 1 },
    },
  ],
}
