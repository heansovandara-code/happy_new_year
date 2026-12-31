type CinematicOverlayProps = {
  sceneKey?: string
  intense?: boolean
}

export function CinematicOverlay({ sceneKey, intense = false }: CinematicOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <div className={`aurora ${intense ? 'aurora-intense' : ''}`} />
      <div className="light-beam" />
      <div className="lens-flare" />
      {sceneKey ? <div key={sceneKey} className="scene-sweep" /> : null}
      {sceneKey && sceneKey !== 'opening' ? (
        <div key={`${sceneKey}-flash`} className="scene-flash" />
      ) : null}
      <div className="cinematic-vignette" />
      <div className="film-grain" />
      <div className="letterbox letterbox-top" />
      <div className="letterbox letterbox-bottom" />
    </div>
  )
}
