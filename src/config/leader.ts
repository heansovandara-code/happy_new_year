const DEFAULT_LEADER_NAME = 'John'
const MAX_LEADER_NAME_LENGTH = 40
const ALLOWED_LEADER_NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u

function titleCaseName(value: string) {
  return value
    .split(' ')
    .map((word) => {
      const lower = word.toLocaleLowerCase()
      return lower.charAt(0).toLocaleUpperCase() + lower.slice(1)
    })
    .join(' ')
}

export function parseLeaderName(search = window.location.search) {
  const raw = new URLSearchParams(search).get('to')?.replace(/\s+/g, ' ').trim() ?? ''
  if (!raw || raw.length > MAX_LEADER_NAME_LENGTH || !ALLOWED_LEADER_NAME.test(raw)) {
    return DEFAULT_LEADER_NAME
  }
  return titleCaseName(raw)
}

export function leaderRevealName(displayName: string) {
  return displayName.toLocaleUpperCase()
}

export function leaderMessageTitle(displayName: string) {
  return `Happy New Year, Leader ${displayName}! ✨🎊`
}

export function leaderMessageParagraphs(displayName: string) {
  return [
    'We, your team, are truly grateful to have you as our leader. Thank you for your kindness, guidance, patience, and for always taking the time to teach us.',
    'We wish you a wonderful life filled with happiness, great health, success, and lots of money! 💰🍀',
    'We also sincerely apologize for the times we may have done something that made you unhappy or disappointed you. We will continue learning, improving, and doing our best as a team.',
    `Wishing you an amazing year ahead, Leader ${displayName}! ❤️🙏✨`,
  ]
}

export function leaderDocumentTitle(displayName: string) {
  return `Happy New Year 2027 | A Special Message for Leader ${displayName}`
}
