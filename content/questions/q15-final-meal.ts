import type { Question } from '@/lib/quiz/types'

// Replaced — the original "last meal" was sentimental but generic.
// New question pulls a small, specific real signal: what you actually
// said to a real person, in the last text you sent before opening this.
export const q15: Question = {
  id: 'q15',
  category: 'reaction',
  prompt: 'Last text you sent before opening this app. Be honest:',
  options: [
    {
      id: 'a',
      label: 'Logistics. A time. A confirmation. A "ok cool."',
      delta: { intellect: 2, loyalty: 2, chaos: -2, materialism: 1, whimsy: -1 },
    },
    {
      id: 'b',
      label: 'A meme, no context, sent at terrifying speed',
      delta: { whimsy: 3, mischief: 3, chaos: 1, weirdness: 2, vanity: -1 },
    },
    {
      id: 'c',
      label: 'Something soft. Asking how someone is. Following up on a thing they told me.',
      delta: { empathy: 3, loyalty: 3, introspection: 1, cynicism: -1 },
    },
    {
      id: 'd',
      label: 'A long thing I’d been drafting for two days. Sent at last possible moment.',
      delta: { introspection: 3, intellect: 1, whimsy: 1, chaos: 1, weirdness: 2 },
    },
  ],
}
