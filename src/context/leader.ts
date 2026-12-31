import { createContext } from 'react'

export type LeaderValue = {
  displayName: string
  revealName: string
  messageTitle: string
  messageParagraphs: string[]
}

export const LeaderContext = createContext<LeaderValue | null>(null)
