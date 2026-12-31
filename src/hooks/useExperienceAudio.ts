import { useContext } from 'react'
import { ExperienceAudioContext } from '../context/experienceAudio'

export function useExperienceAudio() {
  const value = useContext(ExperienceAudioContext)
  if (!value) {
    throw new Error('useExperienceAudio must be used within ExperienceAudioProvider')
  }
  return value
}
