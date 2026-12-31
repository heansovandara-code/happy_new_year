import { motion } from 'framer-motion'
import { COPY } from '../config/experience'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function ClosingScene() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="scene-chrome relative flex h-full flex-col items-center justify-center overflow-y-auto px-6 text-center">
      {!reducedMotion ? <div className="halo-ring" /> : null}
      <motion.div
        className="ornament-line mb-7"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.9 }}
      />
      <motion.h2
        className="silver-shimmer max-w-3xl font-display text-[clamp(1.35rem,5vw,3rem)] leading-tight tracking-[0.08em] silver-glow"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {COPY.closingTitle}
      </motion.h2>
      <motion.p
        className="mt-6 max-w-xl font-serif text-[clamp(1.1rem,3.8vw,1.6rem)] leading-relaxed text-silver"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.9 }}
      >
        {COPY.closingBody}
      </motion.p>
      <motion.p
        className="mt-8 font-serif text-[clamp(1.2rem,4vw,1.8rem)] text-silver-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        {COPY.closingSignoff}
      </motion.p>
      <motion.div
        className="ornament-line mt-8"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 1.05, duration: 0.8 }}
      />
    </div>
  )
}
