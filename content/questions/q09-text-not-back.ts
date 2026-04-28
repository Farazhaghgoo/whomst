import type { Question } from '@/lib/quiz/types'

// Replaced — the original "they took 2 weeks to text back" was fun but
// asked for posture, not truth. This one asks for the truth.
export const q09: Question = {
  id: 'q09',
  category: 'reaction',
  prompt: 'When you say "I’m fine," what’s usually actually happening:',
  options: [
    {
      id: 'a',
      label: 'I am fine. People keep asking. I have always been fine.',
      delta: { cynicism: 2, introspection: 1, vanity: 1, whimsy: -1, empathy: -1, loyalty: 1 },
    },
    {
      id: 'b',
      label: 'I am not fine. I will be. I just don’t want to talk about it like this.',
      delta: { introspection: 3, empathy: 2, loyalty: 2, cynicism: 1, vanity: -1 },
    },
    {
      id: 'c',
      label: 'I’ve forgotten what fine feels like, and I’m okay with that, mostly',
      delta: { cynicism: 3, weirdness: 2, introspection: 3, whimsy: 1, empathy: 1 },
    },
    {
      id: 'd',
      label: 'I’m great, actually. People assume something is wrong. It’s tiring.',
      delta: { vanity: 2, loyalty: 2, chaos: 1, intellect: 1, introspection: -1, cynicism: -1 },
    },
  ],
}
