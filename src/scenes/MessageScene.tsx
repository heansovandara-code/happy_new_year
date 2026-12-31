import { motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { COPY, TIMING } from '../config/experience'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { useLeader } from '../hooks/useLeader'
import { usePausableTimeout } from '../hooks/usePausableTimeout'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type MessageSceneProps = {
  onComplete: () => void
}

export function MessageScene({ onComplete }: MessageSceneProps) {
  const reducedMotion = usePrefersReducedMotion()
  const { messageTitle, messageParagraphs } = useLeader()
  const [visibleParagraphs, setVisibleParagraphs] = useState(reducedMotion ? 4 : 0)
  const [showTitle, setShowTitle] = useState(reducedMotion)
  const [showSignature, setShowSignature] = useState(reducedMotion)

  const revealTitle = useCallback(() => setShowTitle(true), [])
  const revealNextParagraph = useCallback(() => {
    setVisibleParagraphs((value) => value + 1)
  }, [])
  const revealSignature = useCallback(() => setShowSignature(true), [])

  usePausableTimeout(!reducedMotion && !showTitle, 250, revealTitle)
  usePausableTimeout(
    !reducedMotion && showTitle && visibleParagraphs < messageParagraphs.length,
    visibleParagraphs === 0 ? 650 : TIMING.paragraphStaggerMs,
    revealNextParagraph,
    visibleParagraphs,
  )
  usePausableTimeout(
    !reducedMotion && visibleParagraphs >= messageParagraphs.length && !showSignature,
    700,
    revealSignature,
  )

  const ready = showSignature && visibleParagraphs >= messageParagraphs.length

  useAutoAdvance(ready, reducedMotion ? 7000 : TIMING.messageHoldMs, onComplete)

  return (
    <div className="scene-chrome relative flex h-full items-start justify-center overflow-y-auto px-3 sm:px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(126,176,235,0.18),transparent_48%)]" />

      <motion.article
        className="letter-card relative z-10 my-auto w-full max-w-2xl rounded-[1.35rem] px-4 py-6 sm:rounded-[1.6rem] sm:px-10 sm:py-10"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="pointer-events-none absolute inset-x-6 top-3 h-px bg-[linear-gradient(90deg,transparent,rgba(220,229,240,0.45),transparent)] sm:inset-x-8 sm:top-4" />
        {showTitle ? (
          <>
            <motion.p
              className="text-[0.68rem] tracking-[0.16em] text-silver uppercase sm:text-xs sm:tracking-[0.22em]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {COPY.messageEyebrow}
            </motion.p>
            <motion.h2
              className="silver-shimmer mt-3 font-serif text-[clamp(1.45rem,5.4vw,2.8rem)] leading-tight silver-glow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {messageTitle}
            </motion.h2>
          </>
        ) : (
          <div className="h-10" />
        )}

        <div className="mt-5 space-y-3.5 text-[0.95rem] leading-7 text-white/90 sm:mt-6 sm:space-y-4 sm:text-lg sm:leading-8">
          {messageParagraphs.map((paragraph, index) =>
            index < visibleParagraphs ? (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {paragraph}
              </motion.p>
            ) : null,
          )}
          {showSignature ? (
            <motion.p
              className="pt-2 text-right font-serif text-[clamp(1.05rem,3.8vw,1.45rem)] text-silver-light"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {COPY.messageSignature}
            </motion.p>
          ) : null}
        </div>
        <div className="pointer-events-none absolute inset-x-6 bottom-3 h-px bg-[linear-gradient(90deg,transparent,rgba(220,229,240,0.35),transparent)] sm:inset-x-8 sm:bottom-4" />
      </motion.article>
    </div>
  )
}
