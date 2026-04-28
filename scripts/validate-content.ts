// Importing content/index runs the Zod + cross-reference validation as a side
// effect. If anything's wrong, it throws here and the script exits non-zero,
// which is exactly what we want for CI / pre-commit.

import { characters, questions } from '../content'

console.log(`✓ ${characters.length} characters validated`)
console.log(`✓ ${questions.length} questions validated`)
