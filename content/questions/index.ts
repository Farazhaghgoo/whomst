import type { Question } from '@/lib/quiz/types'
import { q01 } from './q01-kitchen-door'
import { q02 } from './q02-three-am'
import { q03 } from './q03-kitchen-appliance'
import { q04 } from './q04-pick-a-crime'
import { q05 } from './q05-found-a-bird'
import { q06 } from './q06-group-project'
import { q07 } from './q07-weird-house'
import { q08 } from './q08-stranger-cries'
import { q09 } from './q09-text-not-back'
import { q10 } from './q10-superpower'
import { q11 } from './q11-found-money'
import { q12 } from './q12-bad-party'
import { q13 } from './q13-text-from-ex'
import { q14 } from './q14-pick-a-color'
import { q15 } from './q15-final-meal'
import { q16 } from './q16-unexpected-post'
import { q17 } from './q17-friend-talked-about'
import { q18 } from './q18-coffee-shop-chairs'
import { q19 } from './q19-friend-vents'
import { q20 } from './q20-how-you-love'

export const questions: readonly Question[] = [
  q01,
  q02,
  q03,
  q04,
  q05,
  q06,
  q07,
  q08,
  q09,
  q10,
  q11,
  q12,
  q13,
  q14,
  q15,
  q16,
  q17,
  q18,
  q19,
  q20,
] as const
