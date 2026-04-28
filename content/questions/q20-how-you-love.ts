import type { Question } from '@/lib/quiz/types'

export const q20: Question = {
  id: 'q20',
  category: 'pick',
  prompt: 'The way you actually show someone you care about them:',
  options: [
    {
      id: 'a',
      label: 'I remember the random things they mentioned once, months ago.',
      delta: { loyalty: 3, introspection: 3, empathy: 2, materialism: -1 },
    },
    {
      id: 'b',
      label: 'I roast them relentlessly. Affectionately. They know.',
      delta: { mischief: 3, empathy: 2, loyalty: 2, vanity: -1 },
    },
    {
      id: 'c',
      label: 'I send them things. Memes. Articles. Voice notes at 11pm. Constantly.',
      delta: { chaos: 2, empathy: 2, whimsy: 3, loyalty: 2 },
    },
    {
      id: 'd',
      label: 'I show up. Physically. In person. Sometimes with snacks.',
      delta: { loyalty: 3, chaos: 2, materialism: 1, whimsy: 2, empathy: 2 },
    },
  ],
}
