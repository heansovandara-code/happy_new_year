import { motion } from 'framer-motion'
import { COPY, TIMING } from '../config/experience'
import { CinematicButton } from '../components/CinematicButton'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type WelcomeSceneProps = {
  onOpen: () => void
}

export function WelcomeScene({ onOpen }: WelcomeSceneProps) {
  const words = COPY.openingLineOne.split(' ')
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="safe-pad relative flex h-full flex-col items-center justify-center px-6 text-center">
      {!reducedMotion ? <div className="halo-ring" /> : null}

      <motion.p
        className="mb-4 font-display text-[0.72rem] tracking-[0.42em] text-silver"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.8 }}
      >
        HAPPY NEW YEAR
      </motion.p>

      <motion.div
        className="ornament-line mb-7"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.25, duration: 1 }}
      />

      <p className="max-w-xl font-display text-[clamp(1.45rem,5.6vw,3rem)] leading-tight silver-glow">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            className="silver-shimmer mr-[0.35em] inline-block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: TIMING.openingLineOneDelay + index * 0.11,
              duration: 0.75,
              ease: 'easeOut',
            }}
          >
            {word}
          </motion.span>
        ))}
      </p>

      <motion.p
        className="mt-5 max-w-lg font-serif text-[clamp(1.15rem,4.4vw,1.8rem)] text-silver-light"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: TIMING.openingLineTwoDelay, duration: 1, ease: 'easeOut' }}
      >
        {COPY.openingLineTwo}
      </motion.p>

      <motion.div
        className="mt-10"
        initial={{ opacity: 0, y: 18, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: TIMING.openingButtonDelay, duration: 0.85, type: 'spring', stiffness: 140 }}
      >
        <CinematicButton onClick={onOpen} className="min-w-[min(100%,20rem)] px-6">
          {COPY.openingCta}
        </CinematicButton>
      </motion.div>

      <motion.div
        className="ornament-line mt-8"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: TIMING.openingButtonDelay + 0.2, duration: 0.9 }}
      />
    </div>
  )
}
