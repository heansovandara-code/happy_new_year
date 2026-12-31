import { motion } from 'framer-motion'
import { COPY } from '../config/experience'
import { CinematicButton } from '../components/CinematicButton'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type ClosingSceneProps = {
  onReplay: () => void
}

export function ClosingScene({ onReplay }: ClosingSceneProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="closing-scene scene-chrome relative flex h-full flex-col overflow-y-auto px-5 text-center sm:px-6">
      <div className="my-auto flex w-full flex-col items-center">
      {!reducedMotion ? <div className="halo-ring" /> : null}
      <motion.div
        className="ornament-line mb-6 sm:mb-7"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.9 }}
      />
      <motion.h2
        className="silver-shimmer max-w-3xl font-display text-[clamp(1.2rem,4.8vw,3rem)] leading-tight tracking-[0.06em] silver-glow sm:tracking-[0.08em]"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {COPY.closingTitle}
      </motion.h2>
      <motion.p
        className="mt-5 max-w-xl font-serif text-[clamp(1.05rem,3.6vw,1.6rem)] leading-relaxed text-silver sm:mt-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.9 }}
      >
        {COPY.closingBody}
      </motion.p>
      <motion.p
        className="mt-6 font-serif text-[clamp(1.1rem,3.8vw,1.8rem)] text-silver-light sm:mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        {COPY.closingSignoff}
      </motion.p>
      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.7 }}
      >
        <CinematicButton onClick={onReplay} className="min-w-[min(100%,16rem)] px-6">
          {COPY.watchAgain}
        </CinematicButton>
      </motion.div>
      <motion.div
        className="ornament-line mt-7 sm:mt-8"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 1.05, duration: 0.8 }}
      />
      </div>
    </div>
  )
}
