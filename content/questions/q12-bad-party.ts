import type { Question } from '@/lib/quiz/types'

export const q12: Question = {
  id: 'q12',
  category: 'scenario',
  prompt: 'You’re at a party that turned out bad. You:',
  options: [
    {
      id: 'a',
      label: 'Stay. Make it weirder. Win.',
      delta: { chaos: 3, mischief: 2, vanity: 1, aggression: 1 },
    },
    {
      id: 'b',
      label: 'Find one good person. Sit on the floor with them. Have the actual best night.',
      delta: { empathy: 3, introspection: 2, loyalty: 1, whimsy: 1 },
    },
    {
      id: 'c',
      label: 'Leave silently. Never speak of it. Block the host on at least one app.',
      delta: { cynicism: 2, introspection: 2, vanity: 1, mischief: 1 },
    },
    {
      id: 'd',
      label: 'Adopt the dog. (There is always a dog.)',
      delta: { whimsy: 3, empathy: 2, weirdness: 2, chaos: 1 },
    },
  ],
}
