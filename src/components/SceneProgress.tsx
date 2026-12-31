type SceneProgressProps = {
  index: number
  total: number
  visible?: boolean
}

export function SceneProgress({ index, total, visible = true }: SceneProgressProps) {
  if (!visible) return null

  return (
    <div
      className="scene-progress absolute bottom-[max(1.35rem,calc(env(safe-area-inset-bottom)+0.85rem))] right-[max(0.75rem,env(safe-area-inset-right))] z-30 flex items-center gap-1.5"
      aria-label={`Scene ${index + 1} of ${total}`}
    >
      {Array.from({ length: total }, (_, sceneIndex) => (
        <span
          key={sceneIndex}
          className={`h-1.5 rounded-full transition ${
            sceneIndex === index
              ? 'w-5 bg-silver-light shadow-[0_0_10px_rgba(220,229,240,0.75)]'
              : 'w-1.5 bg-white/25'
          }`}
        />
      ))}
    </div>
  )
}
