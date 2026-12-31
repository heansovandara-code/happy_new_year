import { useContext } from 'react'
import { ExperienceAudioContext } from '../context/experienceAudio'

export function useExperienceAudio() {
  const context = useContext(ExperienceAudioContext)
  if (!context) {
    throw new Error('useExperienceAudio must be used within ExperienceAudioProvider')
  }
  return context
}
