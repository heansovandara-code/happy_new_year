import { motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { LightRays } from '../components/LightRays'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { useLeader } from '../hooks/useLeader'
import { usePausableTimeout } from '../hooks/usePausableTimeout'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type LeaderRevealSceneProps = {
  onComplete: () => void
}

export function LeaderRevealScene({ onComplete }: LeaderRevealSceneProps) {
  const audio = useExperienceAudio()
  const { revealName } = useLeader()
  const reducedMotion = usePrefersReducedMotion()
  const [step, setStep] = useState(0)
  const letters = revealName.split('')
  const pause = reducedMotion ? 700 : TIMING.revealPauseMs
  const compactName = letters.length > 6

  const goStep1 = useCallback(() => setStep(1), [])
  const goStep2 = useCallback(() => setStep(2), [])
  const goStep3 = useCallback(() => {
    setStep(3)
    audio.playChime()
  }, [audio])

  usePausableTimeout(step === 0, pause, goStep1, step)
  usePausableTimeout(step === 1, pause, goStep2, step)
  usePausableTimeout(step === 2, pause * 1.1, goStep3, step)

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
      <div className="scene-chrome relative z-10 flex flex-col items-center px-5 text-center sm:px-6">
        {step >= 0 ? (
          <motion.p
            className="font-display text-[clamp(0.95rem,4.2vw,2.1rem)] tracking-[0.18em] text-silver sm:tracking-[0.28em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: step === 0 ? 1 : 0.45, y: 0 }}
          >
            {COPY.revealLineOne}
          </motion.p>
        ) : null}

        {step >= 1 ? (
          <motion.p
            className="mt-4 font-display text-[clamp(1.15rem,5.2vw,2.5rem)] tracking-[0.14em] text-silver-light sm:tracking-[0.22em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {COPY.revealLineTwo}
          </motion.p>
        ) : null}

        {step >= 2 ? (
          <motion.p
            className="mt-5 max-w-lg font-serif text-[clamp(1rem,3.6vw,1.5rem)] text-silver"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {COPY.revealPreface}
          </motion.p>
        ) : null}

        {step >= 3 ? (
          <motion.div
            className="mt-7 sm:mt-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="ornament-line mx-auto mb-5 sm:mb-6"
              initial={{ opacity: 0, scaleX: 0.2 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8 }}
            />
            <h2
              className={`flex max-w-[min(100%,22rem)] flex-wrap justify-center font-serif leading-none silver-glow sm:max-w-3xl ${
                compactName
                  ? 'text-[clamp(2.15rem,10.5vw,5.4rem)]'
                  : 'text-[clamp(3.2rem,16vw,8rem)]'
              }`}
            >
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="silver-shimmer inline-block"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * (compactName ? 0.08 : 0.14), duration: 0.7 }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </h2>
            <motion.div
              className="ornament-line mx-auto mt-5 sm:mt-6"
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
