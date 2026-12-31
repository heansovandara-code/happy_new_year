import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { ConfettiCanvas } from '../components/ConfettiCanvas'
import { FireworksCanvas } from '../components/FireworksCanvas'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { usePlayback } from '../hooks/usePlayback'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type FinaleSceneProps = {
  onComplete: () => void
}

export function FinaleScene({ onComplete }: FinaleSceneProps) {
  const audio = useExperienceAudio()
  const { paused } = usePlayback()
  const reducedMotion = usePrefersReducedMotion()
  const announced = useRef(false)

  useEffect(() => {
    if (paused || announced.current) return
    announced.current = true
    audio.highlight()
    audio.playChime()
    audio.playFirework()
  }, [audio, paused])

  useAutoAdvance(true, reducedMotion ? 2800 : TIMING.finaleHoldMs, onComplete)

  return (
    <div className="finale-shell relative flex h-full items-center justify-center overflow-y-auto">
      {!reducedMotion ? <div className="celebrate-flash" /> : null}
      {!reducedMotion ? <FireworksCanvas intensity={1.55} /> : null}
      {!reducedMotion ? <ConfettiCanvas /> : null}
      <motion.div
        className="scene-chrome relative z-10 flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-5"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <motion.div
          className="ornament-line mb-4 sm:mb-5"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9 }}
        />
        <motion.h2
          className="silver-shimmer max-w-full font-display text-[clamp(1.2rem,5.8vw,4.4rem)] leading-none tracking-[0.04em] silver-glow sm:tracking-[0.06em]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95 }}
        >
          {COPY.finaleTitle}
        </motion.h2>
        <motion.p
          className="silver-shimmer mt-1 font-serif text-[clamp(1.85rem,8.6vw,5.4rem)] silver-glow sm:mt-3"
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32, duration: 0.85, type: 'spring', stiffness: 110 }}
        >
          {COPY.finaleYear}
        </motion.p>
        <motion.p
          className="mt-2 text-[0.78rem] tracking-[0.1em] text-silver sm:mt-6 sm:text-lg sm:tracking-[0.12em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {COPY.finaleTagline}
        </motion.p>
        <motion.p
          className="mt-2 font-serif text-[clamp(1.05rem,4vw,2.2rem)] text-silver-light sm:mt-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          {COPY.finaleSignoff}
        </motion.p>
        <motion.div
          className="ornament-line mt-5 sm:mt-6"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        />
      </motion.div>
    </div>
  )
}
