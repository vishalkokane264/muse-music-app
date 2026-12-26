interface PlayingIndicatorProps {
  playing: boolean
}

const barHeights = [10, 18, 13, 23, 15]

export default function PlayingIndicator({ playing }: PlayingIndicatorProps) {
  return (
    <span className={`playing-indicator ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      {barHeights.map((height, index) => <span key={index} style={{ '--bar-height': `${height}px`, '--bar-delay': `${index * 0.09}s` } as React.CSSProperties} />)}
    </span>
  )
}
