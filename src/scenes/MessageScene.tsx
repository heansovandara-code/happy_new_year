import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type MessageSceneProps = {
  onComplete: () => void
}

export function MessageScene({ onComplete }: MessageSceneProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [visibleParagraphs, setVisibleParagraphs] = useState(reducedMotion ? 4 : 0)
  const [showTitle, setShowTitle] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) return
    const titleTimer = window.setTimeout(() => setShowTitle(true), 250)
    const timers = COPY.messageParagraphs.map((_, index) =>
      window.setTimeout(
        () => setVisibleParagraphs(index + 1),
        900 + index * TIMING.paragraphStaggerMs,
      ),
    )
    return () => {
      window.clearTimeout(titleTimer)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [reducedMotion])

  const ready = visibleParagraphs >= COPY.messageParagraphs.length

  useAutoAdvance(ready, reducedMotion ? 6000 : TIMING.messageHoldMs, onComplete)

  return (
    <div className="scene-chrome relative flex h-full items-center justify-center overflow-y-auto px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(126,176,235,0.18),transparent_48%)]" />

      <motion.article
        className="letter-card relative z-10 my-auto w-full max-w-2xl rounded-[1.6rem] px-5 py-8 sm:px-10 sm:py-10"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="pointer-events-none absolute inset-x-8 top-4 h-px bg-[linear-gradient(90deg,transparent,rgba(220,229,240,0.45),transparent)]" />
        {showTitle ? (
          <>
            <motion.p
              className="text-xs tracking-[0.22em] text-silver uppercase"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {COPY.messageEyebrow}
            </motion.p>
            <motion.h2
              className="silver-shimmer mt-3 font-serif text-[clamp(1.7rem,5.5vw,2.8rem)] leading-tight silver-glow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {COPY.messageTitle}
            </motion.h2>
          </>
        ) : (
          <div className="h-10" />
        )}

        <div className="mt-6 space-y-4 text-[0.98rem] leading-7 text-white/90 sm:text-lg sm:leading-8">
          {COPY.messageParagraphs.map((paragraph, index) =>
            index < visibleParagraphs ? (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6 }}
              >
                {paragraph}
              </motion.p>
            ) : null,
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-8 bottom-4 h-px bg-[linear-gradient(90deg,transparent,rgba(220,229,240,0.35),transparent)]" />
      </motion.article>
    </div>
  )
}
