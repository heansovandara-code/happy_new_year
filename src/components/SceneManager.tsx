import { AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'
import { SceneTransition } from './SceneTransition'
import type { SceneId } from '../types/experience'

type SceneManagerProps = {
  scene: SceneId
  children: ReactNode
}

export function SceneManager({ scene, children }: SceneManagerProps) {
  return (
    <AnimatePresence mode="wait">
      <SceneTransition key={scene}>{children}</SceneTransition>
    </AnimatePresence>
  )
}
