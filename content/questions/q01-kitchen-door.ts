import type { Question } from '@/lib/quiz/types'

export const q01: Question = {
  id: 'q01',
  category: 'scenario',
  prompt: 'A door appears in your kitchen that wasn’t there yesterday. Be honest:',
  options: [
    {
      id: 'a',
      label: 'Open it. Obviously. I will deal with whatever is on the other side later.',
      delta: { chaos: 3, whimsy: 2, weirdness: 1, introspection: -2, mischief: 1 },
    },
    {
      id: 'b',
      label: 'Pretend it’s always been there. It’s mine now. I am not asking questions.',
      delta: { weirdness: 3, vanity: 1, cynicism: 2, mischief: 2, intellect: -1 },
    },
    {
      id: 'c',
      label: 'Take a photo. Send it to one person. Wait for them to tell me what to do.',
      delta: { empathy: 2, loyalty: 2, introspection: 2, vanity: 1, weirdness: 1, chaos: -1 },
    },
    {
      id: 'd',
      label: 'Move the fridge in front of it. We are not doing this today.',
      delta: { introspection: 1, cynicism: 3, chaos: -2, intellect: 2, weirdness: 2 },
    },
  ],
}
