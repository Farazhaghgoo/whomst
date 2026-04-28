import type { Question } from '@/lib/quiz/types'

// Filename kept (q05) for stable share-code IDs across content edits.
// Content swapped from absurd → real-life behavior signal.
export const q05: Question = {
  id: 'q05',
  category: 'scenario',
  prompt: 'Your apartment at 11pm on a Tuesday — honest description:',
  options: [
    {
      id: 'a',
      label: 'Tidy. Lit on purpose. Something gentle on. I prepared for tonight.',
      delta: { chaos: -2, intellect: 2, loyalty: 2, materialism: 2, introspection: 1 },
    },
    {
      id: 'b',
      label: 'A controlled disaster. I know where everything is. Don’t move it.',
      delta: { chaos: 3, mischief: 1, weirdness: 2, vanity: -1, introspection: 1 },
    },
    {
      id: 'c',
      label: 'One lamp on, no shoes, the dishes I’ll do tomorrow, the dishes I won’t',
      delta: { introspection: 3, whimsy: 1, cynicism: 1, materialism: -2 },
    },
    {
      id: 'd',
      label: 'I’m not at home. I’m never at home at 11pm on a Tuesday.',
      delta: { chaos: 2, whimsy: 2, loyalty: -1, empathy: 2, mischief: 2 },
    },
  ],
}
