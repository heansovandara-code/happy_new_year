import { AnimatePresence, motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { COPY, TIMING } from '../config/experience'
import { getTeamPhotos } from '../config/photos'
import { useAutoAdvance } from '../hooks/useAutoAdvance'
import { usePausableTimeout } from '../hooks/usePausableTimeout'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type TeamMemoriesSceneProps = {
  onComplete: () => void
}

export function TeamMemoriesScene({ onComplete }: TeamMemoriesSceneProps) {
  const photos = useMemo(() => getTeamPhotos(), [])
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [loadedId, setLoadedId] = useState<string | null>(null)
  const photo = photos[index]
  const usingPlaceholders = photos.every((item) => item.src === null)
  const isLast = index >= photos.length - 1
  const interval = reducedMotion ? 3000 : TIMING.photoIntervalMs
  const photoReady = !photo.src || loadedId === photo.id

  const goNextPhoto = useCallback(() => {
    setIndex((value) => Math.min(value + 1, photos.length - 1))
  }, [photos.length])

  usePausableTimeout(!isLast && photoReady, interval, goNextPhoto, index)
  useAutoAdvance(isLast && photoReady, interval, onComplete, index)

  return (
    <div className="scene-chrome relative flex h-full flex-col overflow-y-auto px-4 sm:px-5">
      <div className="memories-layout my-auto flex w-full flex-col items-center">
      <motion.div
        className="memories-copy mb-3 w-full max-w-2xl text-center sm:mb-4"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="ornament-line mx-auto mb-3 sm:mb-4" />
        <h2 className="silver-shimmer font-display text-[clamp(1.05rem,4.6vw,3.2rem)] tracking-[0.08em] silver-glow sm:tracking-[0.1em]">
          {COPY.memoriesHeading}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[0.78rem] leading-relaxed text-silver sm:mt-3 sm:text-base">
          {COPY.memoriesSubtitle}
        </p>
      </motion.div>

      <div className="memories-photo relative mx-auto w-full max-w-[min(100%,22rem)] sm:max-w-md">
        <div className="photo-frame gallery-frame mx-auto aspect-[3/4] w-full">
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
                  {!photoReady ? <div className="photo-shimmer absolute inset-0 z-[2]" /> : null}
                  <img
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                    onLoad={() => setLoadedId(photo.id)}
                  />
                  <motion.img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    className="relative z-[1] h-full w-full object-contain"
                    initial={{ scale: 1.01 }}
                    animate={{ scale: reducedMotion ? 1 : 1.06 }}
                    transition={{ duration: TIMING.photoIntervalMs / 1000, ease: 'linear' }}
                    onLoad={() => setLoadedId(photo.id)}
                    onError={() => setLoadedId(photo.id)}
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
          className="mt-3 px-2 text-center text-sm tracking-wide text-silver-light/90 sm:mt-4"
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

      <div className="mt-4 flex items-center justify-center gap-2 sm:mt-5" aria-hidden="true">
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
    </div>
  )
}
