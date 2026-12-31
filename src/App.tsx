import { useCallback, useEffect } from 'react'
import { BackgroundMusicController } from './components/BackgroundMusicController'
import { CinematicOverlay } from './components/CinematicOverlay'
import { ParticleBackground } from './components/ParticleBackground'
import { PauseControl } from './components/PauseControl'
import { SceneManager } from './components/SceneManager'
import { SceneProgress } from './components/SceneProgress'
import { SparkleField } from './components/SparkleField'
import { StarfieldBackground } from './components/StarfieldBackground'
import { ExperienceAudioProvider } from './context/ExperienceAudioContext'
import { LeaderProvider } from './context/LeaderContext'
import { PlaybackProvider } from './context/PlaybackContext'
import { preloadTeamPhotos } from './config/photos'
import { useExperienceAudio } from './hooks/useExperienceAudio'
import { usePlayback } from './hooks/usePlayback'
import { useSceneManager } from './hooks/useSceneManager'
import { ClosingScene } from './scenes/ClosingScene'
import { CountdownScene } from './scenes/CountdownScene'
import { FinaleScene } from './scenes/FinaleScene'
import { LeaderRevealScene } from './scenes/LeaderRevealScene'
import { MessageScene } from './scenes/MessageScene'
import { TeamMemoriesScene } from './scenes/TeamMemoriesScene'
import { WelcomeScene } from './scenes/WelcomeScene'

function Experience() {
  const audio = useExperienceAudio()
  const { paused, setPaused } = usePlayback()
  const { scene, index, total, runId, goTo, goNext, replay } = useSceneManager()

  useEffect(() => {
    preloadTeamPhotos(4)
    audio.preload()
  }, [audio])

  useEffect(() => {
    if (!audio.started) return
    if (paused) audio.pause()
    else void audio.resume()
  }, [audio, paused])

  const openExperience = useCallback(() => {
    setPaused(false)
    void audio.start()
    goTo('countdown')
  }, [audio, goTo, setPaused])

  const replayExperience = useCallback(() => {
    setPaused(false)
    audio.reset()
    replay()
  }, [audio, replay, setPaused])

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,#0d1b30_0%,#07111f_64%)]" />
      <StarfieldBackground />
      <ParticleBackground
        intensity={
          scene === 'opening'
            ? 1.05
            : scene === 'finale'
              ? 1.55
              : scene === 'countdown'
                ? 1.2
                : 1.1
        }
      />
      <SparkleField />
      <BackgroundMusicController />
      <PauseControl visible={scene !== 'opening'} />
      <SceneProgress index={index} total={total} visible={scene !== 'opening'} />

      <SceneManager scene={scene}>
        <div key={runId} className="h-full">
          {scene === 'opening' ? <WelcomeScene onOpen={openExperience} /> : null}
          {scene === 'countdown' ? <CountdownScene onComplete={goNext} /> : null}
          {scene === 'memories' ? <TeamMemoriesScene onComplete={goNext} /> : null}
          {scene === 'reveal' ? <LeaderRevealScene onComplete={goNext} /> : null}
          {scene === 'message' ? <MessageScene onComplete={goNext} /> : null}
          {scene === 'finale' ? <FinaleScene onComplete={goNext} /> : null}
          {scene === 'closing' ? <ClosingScene onReplay={replayExperience} /> : null}
        </div>
      </SceneManager>
      <CinematicOverlay
        sceneKey={scene}
        intense={scene === 'countdown' || scene === 'finale' || scene === 'reveal'}
      />
      {paused && scene !== 'opening' ? (
        <div className="pause-veil pointer-events-none absolute inset-0 z-[25]" />
      ) : null}
    </main>
  )
}

export default function App() {
  return (
    <ExperienceAudioProvider>
      <PlaybackProvider>
        <LeaderProvider>
          <Experience />
        </LeaderProvider>
      </PlaybackProvider>
    </ExperienceAudioProvider>
  )
}
