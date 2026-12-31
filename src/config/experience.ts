import type { SceneId } from '../types/experience'

export const LEADER_NAME = 'JOHN'

export const SCENE_ORDER: SceneId[] = [
  'opening',
  'countdown',
  'memories',
  'reveal',
  'message',
  'finale',
  'closing',
]

export const COPY = {
  openingLineOne: 'Every new year brings a new story...',
  openingLineTwo: 'Something special is waiting for you.',
  openingCta: 'ENTER THE EXPERIENCE',
  happyNewYear: 'HAPPY NEW YEAR!',
  yearCelebration: '2027',
  memoriesHeading: 'ONE TEAM. ONE JOURNEY.',
  memoriesSubtitle:
    'Every moment, every challenge, every achievement — we made it together.',
  revealLineOne: 'A SPECIAL MESSAGE',
  revealLineTwo: 'FOR OUR LEADER',
  revealPreface: 'Behind every great team, there is a great leader.',
  messageEyebrow: 'WITH GRATITUDE AND APPRECIATION',
  messageTitle: 'Happy New Year, Leader John! ✨🎊',
  messageParagraphs: [
    'We, your team, are truly grateful to have you as our leader. Thank you for your kindness, guidance, patience, and for always taking the time to teach us.',
    'We wish you a wonderful life filled with happiness, great health, success, and lots of money! 💰🍀',
    'We also sincerely apologize for the times we may have done something that made you unhappy or disappointed you. We will continue learning, improving, and doing our best as a team.',
    'Wishing you an amazing year ahead, Leader John! ❤️🙏✨',
  ],
  finaleTitle: 'HAPPY NEW YEAR',
  finaleYear: '2027',
  finaleTagline: 'NEW YEAR. NEW DREAMS. ONE TEAM.',
  finaleSignoff: 'WITH LOVE, YOUR TEAM ❤️',
  closingTitle: 'THANK YOU FOR BEING PART OF OUR JOURNEY.',
  closingBody:
    'May 2027 bring us more memories, growth, and success together.',
  closingSignoff: 'WITH LOVE, YOUR TEAM ❤️',
  messageSignature: 'With love, your team ❤️',
  watchAgain: 'WATCH AGAIN',
  continue: 'Continue',
  skip: 'Skip',
  replay: 'REPLAY EXPERIENCE',
  previous: 'Previous',
  next: 'Next',
} as const

export const TIMING = {
  openingLineOneDelay: 0.5,
  openingLineTwoDelay: 1.6,
  openingButtonDelay: 2.6,
  countdownStepMs: 1200,
  celebrationHoldMs: 4000,
  photoIntervalMs: 4200,
  revealPauseMs: 1500,
  revealHoldMs: 3200,
  paragraphStaggerMs: 1000,
  messageHoldMs: 14000,
  finaleHoldMs: 5600,
} as const
