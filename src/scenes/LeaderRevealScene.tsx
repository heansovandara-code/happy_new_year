import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LightRays } from '../components/LightRays'
import { COPY, LEADER_NAME, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type LeaderRevealSceneProps = {
  onComplete: () => void
}

export function LeaderRevealScene({ onComplete }: LeaderRevealSceneProps) {
  const audio = useExperienceAudio()
  const reducedMotion = usePrefersReducedMotion()
  const [step, setStep] = useState(0)
  const letters = LEADER_NAME.split('')

  useEffect(() => {
    const pause = reducedMotion ? 700 : TIMING.revealPauseMs
    const timers = [
      window.setTimeout(() => setStep(1), pause),
      window.setTimeout(() => setStep(2), pause * 2),
      window.setTimeout(() => {
        setStep(3)
        audio.playChime()
      }, pause * 3.1),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [audio, reducedMotion])

  useAutoAdvance(
    step >= 3,
    reducedMotion ? 2000 : TIMING.revealHoldMs,
    onComplete,
  )

  return (
    <div className="relative flex h-full items-center justify-center overflow-y-auto">
      <motion.div
        className="absolute inset-0 bg-navy"
        initial={{ opacity: 0.94 }}
        animate={{ opacity: step >= 3 ? 0.18 : 0.42 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
      <LightRays active={!reducedMotion && step >= 2} />
      <motion.div
        className="spotlight"
        initial={{ opacity: 0, scale: 0.62 }}
        animate={{ opacity: step >= 3 ? 1 : 0.55, scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />
      {step >= 3 && !reducedMotion ? <div className="celebrate-flash" /> : null}
      <div className="scene-chrome relative z-10 flex flex-col items-center px-6 text-center">
        {step >= 0 ? (
          <motion.p
            className="font-display text-[clamp(1.15rem,4.6vw,2.1rem)] tracking-[0.28em] text-silver"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: step === 0 ? 1 : 0.45, y: 0 }}
          >
            {COPY.revealLineOne}
          </motion.p>
        ) : null}

        {step >= 1 ? (
          <motion.p
            className="mt-4 font-display text-[clamp(1.35rem,5.4vw,2.5rem)] tracking-[0.22em] text-silver-light"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {COPY.revealLineTwo}
          </motion.p>
        ) : null}

        {step >= 2 ? (
          <motion.p
            className="mt-5 max-w-lg font-serif text-[clamp(1.05rem,3.8vw,1.5rem)] text-silver"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {COPY.revealPreface}
          </motion.p>
        ) : null}

        {step >= 3 ? (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="ornament-line mx-auto mb-6"
              initial={{ opacity: 0, scaleX: 0.2 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
            <h2 className="font-serif text-[clamp(3.6rem,16vw,8rem)] leading-none silver-glow">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="silver-shimmer inline-block"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.14, duration: 0.7 }}
                >
                  {letter}
                </motion.span>
              ))}
            </h2>
            <motion.div
              className="ornament-line mx-auto mt-6"
              initial={{ opacity: 0, scaleX: 0.2 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            />
          </motion.div>
        ) : null}
      </div>
    </div>
  )
}
