import type { Question } from '@/lib/quiz/types'

export const q02: Question = {
  id: 'q02',
  category: 'reaction',
  prompt: 'It’s 3am and you’re awake. The honest reason:',
  options: [
    {
      id: 'a',
      label: 'Spiraling about something I said in 2017. It was fine. I know it was fine.',
      delta: { introspection: 3, cynicism: 2, empathy: 2, loyalty: 1, vanity: 1 },
    },
    {
      id: 'b',
      label: 'I had an idea four hours ago and I’m only now seeing what to do with it',
      delta: { intellect: 3, chaos: 2, mischief: 1, weirdness: 1, loyalty: -1 },
    },
    {
      id: 'c',
      label: 'I don’t know. I drift. I’m awake. Something will reveal itself.',
      delta: { whimsy: 2, weirdness: 3, introspection: 2, intellect: -1, materialism: -1 },
    },
    {
      id: 'd',
      label: 'I am the night. I work better here. The rest of the day is theatre.',
      delta: { chaos: 3, vanity: 2, mischief: 2, aggression: 1, intellect: 1, empathy: -1 },
    },
  ],
}
