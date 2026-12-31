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
    <div className="safe-pad relative flex h-full flex-col overflow-y-auto px-5 py-8 text-center sm:px-6">
      <div className="my-auto flex w-full flex-col items-center">
      {!reducedMotion ? <div className="halo-ring" /> : null}

      <motion.p
        className="mb-3 font-display text-[0.68rem] tracking-[0.34em] text-silver sm:mb-4 sm:text-[0.72rem] sm:tracking-[0.42em]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.8 }}
      >
        HAPPY NEW YEAR
      </motion.p>

      <motion.div
        className="ornament-line mb-5 sm:mb-7"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.25, duration: 1 }}
      />

      <p className="max-w-xl font-display text-[clamp(1.28rem,5.4vw,3rem)] leading-tight silver-glow">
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
        className="mt-4 max-w-lg font-serif text-[clamp(1.05rem,4.2vw,1.8rem)] text-silver-light sm:mt-5"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: TIMING.openingLineTwoDelay, duration: 1, ease: 'easeOut' }}
      >
        {COPY.openingLineTwo}
      </motion.p>

      <motion.div
        className="mt-6 sm:mt-10"
        initial={{ opacity: 0, y: 18, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: TIMING.openingButtonDelay, duration: 0.85, type: 'spring', stiffness: 140 }}
      >
        <CinematicButton onClick={onOpen} className="min-w-[min(100%,20rem)] px-5 sm:px-6">
          {COPY.openingCta}
        </CinematicButton>
      </motion.div>

      <motion.div
        className="ornament-line mt-7 sm:mt-8"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: TIMING.openingButtonDelay + 0.2, duration: 0.9 }}
      />
      </div>
    </div>
  )
}
