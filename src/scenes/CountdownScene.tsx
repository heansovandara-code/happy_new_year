import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ConfettiCanvas } from '../components/ConfettiCanvas'
import { FireworksCanvas } from '../components/FireworksCanvas'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type CountdownSceneProps = {
  onComplete: () => void
}

export function CountdownScene({ onComplete }: CountdownSceneProps) {
  const audio = useExperienceAudio()
  const reducedMotion = usePrefersReducedMotion()
  const [count, setCount] = useState(3)
  const [celebrating, setCelebrating] = useState(false)

  useEffect(() => {
    if (celebrating) return

    audio.playCountdown()
    const step = reducedMotion ? 800 : TIMING.countdownStepMs
    const timer = window.setTimeout(() => {
      if (count > 1) {
        setCount((value) => value - 1)
      } else {
        setCelebrating(true)
      }
    }, step)

    return () => window.clearTimeout(timer)
  }, [audio, celebrating, count, reducedMotion])

  useEffect(() => {
    if (!celebrating) return
    audio.playChime()
    audio.playFirework()
  }, [audio, celebrating])

  useAutoAdvance(
    celebrating,
    reducedMotion ? 2400 : TIMING.celebrationHoldMs,
    onComplete,
  )

  return (
    <div className="relative flex h-full items-center justify-center overflow-y-auto">
      {celebrating && !reducedMotion ? <div className="celebrate-flash" /> : null}
      {celebrating && !reducedMotion ? <FireworksCanvas intensity={1.35} /> : null}
      {celebrating && !reducedMotion ? <ConfettiCanvas /> : null}

      <div className="scene-chrome relative z-10 flex w-full flex-col items-center px-5 text-center">
        <AnimatePresence mode="wait">
          {!celebrating ? (
            <motion.div
              key={count}
              initial={{ opacity: 0, scale: 0.42 }}
              animate={
                reducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, x: [0, -6, 6, -3, 0] }
              }
              exit={{ opacity: 0, scale: 1.35 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
            >
              <span className="countdown-ring-outer" />
              <span className="countdown-ring" />
              <motion.span
                className="silver-shimmer font-display text-[clamp(6rem,28vw,12rem)] leading-none silver-glow"
                animate={reducedMotion ? undefined : { scale: [1, 1.04, 1] }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              >
                {count}
              </motion.span>
            </motion.div>
          ) : (
            <motion.div
              key="celebrate"
              initial={{ opacity: 0, y: 22, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="ornament-line mb-5" />
              <motion.h1
                className="silver-shimmer max-w-full font-display text-[clamp(1.7rem,8vw,5.2rem)] tracking-[0.06em] silver-glow"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7 }}
              >
                {COPY.happyNewYear}
              </motion.h1>
              <motion.p
                className="mt-4 font-serif text-[clamp(2.4rem,10vw,5.2rem)] text-white silver-glow"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.7, type: 'spring', stiffness: 120 }}
              >
                {COPY.yearCelebration}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
