import type { Character } from '@/lib/quiz/types'
import { threeAmGoblin } from './3am-goblin'
import { ancientMariner } from './ancient-mariner'
import { aspiringInfluencer } from './aspiring-influencer'
import { bartender } from './bartender'
import { chaosLibrarian } from './chaos-librarian'
import { chaoticGoodBaker } from './chaotic-good-baker'
import { coolAunt } from './cool-aunt'
import { criesAtCommercials } from './cries-at-commercials'
import { detective } from './detective'
import { dinerStayer } from './diner-stayer'
import { emailPerson } from './email-person'
import { feralAccountant } from './feral-accountant'
import { flipPhonePerson } from './flip-phone-person'
import { giftedKidBurnout } from './gifted-kid-burnout'
import { groupChatAnthropologist } from './group-chat-anthropologist'
import { hauntedLibrary } from './haunted-library'
import { knightForgotQuest } from './knight-forgot-quest'
import { lastPringle } from './last-pringle'
import { lovedKnife } from './loved-knife'
import { mainCharacterEnergy } from './main-character-energy'
import { oneWhoLeftItAll } from './one-who-left-it-all'
import { overlyAttachedPlant } from './overly-attached-plant'
import { plantDoingFine } from './plant-doing-fine'
import { protectiveRageFriend } from './protective-rage-friend'
import { raccoonInTheSnacks } from './raccoon-in-the-snacks'
import { sentientRoomba } from './sentient-roomba'
import { stageManager } from './stage-manager'
import { theIckGenerator } from './the-ick-generator'
import { unhingedPinterest } from './unhinged-pinterest'
import { witchTea } from './witch-tea'

export const characters: readonly Character[] = [
  // common
  emailPerson,
  plantDoingFine,
  groupChatAnthropologist,
  mainCharacterEnergy,
  flipPhonePerson,
  // uncommon
  witchTea,
  coolAunt,
  threeAmGoblin,
  stageManager,
  criesAtCommercials,
  theIckGenerator,
  chaoticGoodBaker,
  // rare
  hauntedLibrary,
  bartender,
  detective,
  dinerStayer,
  giftedKidBurnout,
  protectiveRageFriend,
  aspiringInfluencer,
  chaosLibrarian,
  // legendary
  knightForgotQuest,
  oneWhoLeftItAll,
  ancientMariner,
  // cursed
  sentientRoomba,
  lastPringle,
  lovedKnife,
  feralAccountant,
  unhingedPinterest,
  overlyAttachedPlant,
  raccoonInTheSnacks,
] as const
