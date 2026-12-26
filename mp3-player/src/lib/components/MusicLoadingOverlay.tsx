const barHeights = [14, 26, 18, 30, 12]

interface MusicLoadingOverlayProps {
  trackTitle: string
}

export default function MusicLoadingOverlay({ trackTitle }: MusicLoadingOverlayProps) {
  return (
    <div className="music-loading-backdrop" role="status" aria-live="polite">
      <div className="music-loading-card">
        <div className="music-loading-ring">
          <div className="music-loading-bars" aria-hidden="true">
            {barHeights.map((height, index) => (
              <span key={index} style={{ '--bar-height': `${height}px`, '--bar-delay': `${index * -0.07}s` } as React.CSSProperties} />
            ))}
          </div>
        </div>
        <strong>Getting your music ready</strong>
        <span className="music-loading-title">{trackTitle}</span>
      </div>
    </div>
  )
}
