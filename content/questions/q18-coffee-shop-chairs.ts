import type { Question } from '@/lib/quiz/types'

export const q18: Question = {
  id: 'q18',
  category: 'reaction',
  prompt: 'Your coffee shop rearranged the furniture. Your honest reaction:',
  options: [
    {
      id: 'a',
      label: 'Fine. I\'ll sit somewhere new. Maybe this is growth.',
      delta: { whimsy: 2, chaos: 1, materialism: -2, cynicism: -1 },
    },
    {
      id: 'b',
      label: 'That was my spot. They moved my spot. I need a moment.',
      delta: { loyalty: 2, materialism: 3, introspection: 2, cynicism: 1 },
    },
    {
      id: 'c',
      label: 'I\'m going somewhere else now. We\'re done here.',
      delta: { cynicism: 3, aggression: 2, loyalty: -2, materialism: 1 },
    },
    {
      id: 'd',
      label: 'I ask the barista why they did it and end up in a twenty-minute conversation.',
      delta: { empathy: 3, intellect: 2, weirdness: 2, whimsy: 1 },
    },
  ],
}
