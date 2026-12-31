import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { ConfettiCanvas } from '../components/ConfettiCanvas'
import { FireworksCanvas } from '../components/FireworksCanvas'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type FinaleSceneProps = {
  onComplete: () => void
}

export function FinaleScene({ onComplete }: FinaleSceneProps) {
  const audio = useExperienceAudio()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    audio.highlight()
    audio.playChime()
    audio.playFirework()
  }, [audio])

  useAutoAdvance(true, reducedMotion ? 2800 : TIMING.finaleHoldMs, onComplete)

  return (
    <div className="finale-shell relative flex h-full items-center justify-center overflow-y-auto">
      {!reducedMotion ? <div className="celebrate-flash" /> : null}
      {!reducedMotion ? <FireworksCanvas intensity={1.55} /> : null}
      {!reducedMotion ? <ConfettiCanvas /> : null}
      <motion.div
        className="scene-chrome relative z-10 flex w-full max-w-3xl flex-col items-center px-5 text-center"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <motion.div
          className="ornament-line mb-5"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9 }}
        />
        <motion.h2
          className="silver-shimmer max-w-full font-display text-[clamp(1.35rem,6.2vw,4.4rem)] leading-none tracking-[0.06em] silver-glow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95 }}
        >
          {COPY.finaleTitle}
        </motion.h2>
        <motion.p
          className="silver-shimmer mt-1 font-serif text-[clamp(2rem,9vw,5.4rem)] sm:mt-3 silver-glow"
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32, duration: 0.85, type: 'spring', stiffness: 110 }}
        >
          {COPY.finaleYear}
        </motion.p>
        <motion.p
          className="mt-2 text-sm tracking-[0.12em] text-silver sm:mt-6 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {COPY.finaleTagline}
        </motion.p>
        <motion.p
          className="mt-2 font-serif text-[clamp(1.15rem,4.2vw,2.2rem)] text-silver-light sm:mt-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          {COPY.finaleSignoff}
        </motion.p>
        <motion.div
          className="ornament-line mt-6"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        />
      </motion.div>
    </div>
  )
}
