import type { Question } from '@/lib/quiz/types'

export const q19: Question = {
  id: 'q19',
  category: 'scenario',
  prompt: 'A friend vents to you about something. They haven\'t asked for advice. You:',
  options: [
    {
      id: 'a',
      label: 'Listen. Ask questions. Don\'t offer solutions unless they ask.',
      delta: { empathy: 3, loyalty: 3, introspection: 1, aggression: -2 },
    },
    {
      id: 'b',
      label: 'Listen for a while, then tell them what they actually need to hear.',
      delta: { loyalty: 2, aggression: 2, cynicism: 2, empathy: 1 },
    },
    {
      id: 'c',
      label: 'Listen fully, then send them a voice note two hours later once I\'ve processed.',
      delta: { introspection: 3, empathy: 2, loyalty: 2, whimsy: 1 },
    },
    {
      id: 'd',
      label: 'Start panicking internally about saying the wrong thing and get weird.',
      delta: { introspection: 3, empathy: 2, chaos: 2, cynicism: -1 },
    },
  ],
}
