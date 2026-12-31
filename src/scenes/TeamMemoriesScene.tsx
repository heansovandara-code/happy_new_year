import { AnimatePresence, motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { COPY, TIMING } from '../config/experience'
import { getTeamPhotos } from '../config/photos'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type TeamMemoriesSceneProps = {
  onComplete: () => void
}

export function TeamMemoriesScene({ onComplete }: TeamMemoriesSceneProps) {
  const photos = useMemo(() => getTeamPhotos(), [])
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  const usingPlaceholders = photos.every((item) => item.src === null)
  const isLast = index >= photos.length - 1
  const interval = reducedMotion ? 3000 : TIMING.photoIntervalMs

  useEffect(() => {
    if (isLast) return
    const timer = window.setTimeout(() => {
      setIndex((value) => Math.min(value + 1, photos.length - 1))
    }, interval)
    return () => window.clearTimeout(timer)
  }, [index, interval, isLast, photos.length])

  useAutoAdvance(isLast, interval, onComplete)

  return (
    <div className="scene-chrome relative flex h-full flex-col items-center justify-center overflow-y-auto px-5 max-[520px]:justify-start">
      <motion.div
        className="mb-3 max-w-2xl text-center sm:mb-6"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="ornament-line mx-auto mb-4" />
        <h2 className="silver-shimmer font-display text-[clamp(1.15rem,4.8vw,3.2rem)] tracking-[0.1em] silver-glow">
          {COPY.memoriesHeading}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-silver sm:mt-3 sm:text-base">
          {COPY.memoriesSubtitle}
        </p>
      </motion.div>

      <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
        <div className="photo-frame aspect-[3/4] max-h-[62dvh] w-full">
          <AnimatePresence>
            <motion.div
              key={photo.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {photo.src ? (
                <>
                  <img
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                  />
                  <motion.img
                    src={photo.src}
                    alt={photo.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="relative z-[1] h-full w-full object-contain"
                    initial={{ scale: 1.01 }}
                    animate={{ scale: reducedMotion ? 1 : 1.06 }}
                    transition={{ duration: TIMING.photoIntervalMs / 1000, ease: 'linear' }}
                  />
                </>
              ) : (
                <motion.div
                  className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(126,176,235,0.28),transparent_58%),#12243c] px-6 text-center"
                  initial={{ scale: 1 }}
                  animate={{ scale: reducedMotion ? 1 : 1.08 }}
                  transition={{ duration: TIMING.photoIntervalMs / 1000, ease: 'linear' }}
                >
                  <Camera className="mb-4 text-silver-light" size={34} />
                  <p className="font-display text-2xl text-silver-light">
                    Team Photo {String(index + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-silver">
                    Add real team photos to src/assets/images/team to replace this frame.
                  </p>
                </motion.div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(7,17,31,0.5)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(186,214,255,0.12),transparent_30%,rgba(7,17,31,0.28))]" />
              <div className="photo-sheen" />
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p
          key={`${photo.id}-caption`}
          className="mt-4 text-center text-sm tracking-wide text-silver-light/90"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {photo.caption ?? 'A moment we made together'}
        </motion.p>
        {usingPlaceholders ? (
          <p className="mt-2 hidden text-center text-xs text-silver sm:block">
            Placeholder gallery — waiting for your team’s real photos.
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
        {photos.map((item, photoIndex) => (
          <span
            key={item.id}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              photoIndex === index ? 'w-7 bg-silver-light shadow-[0_0_12px_rgba(220,229,240,0.7)]' : 'w-2.5 bg-white/25'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
