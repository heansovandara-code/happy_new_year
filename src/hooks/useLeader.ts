import { useContext } from 'react'
import { LeaderContext } from '../context/leader'

export function useLeader() {
  const value = useContext(LeaderContext)
  if (!value) {
    throw new Error('useLeader must be used within LeaderProvider')
  }
  return value
}
