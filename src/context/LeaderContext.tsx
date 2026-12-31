import { useEffect, useMemo, type ReactNode } from 'react'
import {
  leaderDocumentTitle,
  leaderMessageParagraphs,
  leaderMessageTitle,
  leaderRevealName,
  parseLeaderName,
} from '../config/leader'
import { LeaderContext } from './leader'

export function LeaderProvider({ children }: { children: ReactNode }) {
  const displayName = useMemo(() => parseLeaderName(), [])
  const value = useMemo(
    () => ({
      displayName,
      revealName: leaderRevealName(displayName),
      messageTitle: leaderMessageTitle(displayName),
      messageParagraphs: leaderMessageParagraphs(displayName),
    }),
    [displayName],
  )

  useEffect(() => {
    document.title = leaderDocumentTitle(displayName)
  }, [displayName])

  return <LeaderContext.Provider value={value}>{children}</LeaderContext.Provider>
}
