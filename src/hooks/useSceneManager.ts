import { useCallback, useMemo, useState } from 'react'
import { SCENE_ORDER } from '../config/experience'
import type { SceneId } from '../types/experience'

export function useSceneManager(initial: SceneId = 'opening') {
  const [scene, setScene] = useState<SceneId>(initial)
  const [runId, setRunId] = useState(0)

  const index = SCENE_ORDER.indexOf(scene)
  const total = SCENE_ORDER.length

  const goTo = useCallback((next: SceneId) => {
    setScene(next)
  }, [])

  const goNext = useCallback(() => {
    setScene((current) => {
      const currentIndex = SCENE_ORDER.indexOf(current)
      return SCENE_ORDER[Math.min(currentIndex + 1, SCENE_ORDER.length - 1)]
    })
  }, [])

  const replay = useCallback(() => {
    setScene('opening')
    setRunId((value) => value + 1)
  }, [])

  return useMemo(
    () => ({
      scene,
      index,
      total,
      runId,
      goTo,
      goNext,
      replay,
    }),
    [goNext, goTo, index, replay, runId, scene, total],
  )
}
