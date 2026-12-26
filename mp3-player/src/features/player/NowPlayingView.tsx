import { useEffect } from 'react'
import type { ChangeEvent } from 'react'
import { formatTime } from '../../utils/formatTime'
import CoverArt from '../../lib/components/CoverArt'
import Icon from '../../lib/components/Icon'
import IconButton from '../../lib/components/IconButton'
import PlayingIndicator from '../../lib/components/PlayingIndicator'
import { coverAccents } from '../../data/tracks'
import type { NowPlayingViewProps } from './interfaces'

export default function NowPlayingView({
  track, playing, liked, progress, duration, onTogglePlayback, onPlayNext, onToggleLike, onSeek, onClose,
}: NowPlayingViewProps) {
  const artist = track.artist === 'Your library' ? '' : track.artist
  const screenStyle = { '--cover-accent': coverAccents[track.cover] ?? '#a4f05b' } as React.CSSProperties

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => onSeek(Number(event.target.value))
  const playedPercent = duration ? `${(progress / duration) * 100}%` : '0%'

  return (
    <main className="now-playing-screen" style={screenStyle} role="dialog" aria-modal="true" aria-labelledby="now-playing-title">
      <CoverArt cover={track.cover} title={track.title} artist={track.artist} className="now-playing-wallpaper" />
      <header className="now-playing-header">
        <IconButton className="now-playing-close" icon="close" label="Close now playing" onClick={onClose} autoFocus />
        <div><span>NOW PLAYING</span></div>
        <button className={`like-button now-playing-like ${liked ? 'liked' : ''}`} aria-label={liked ? 'Unlike song' : 'Like song'} onClick={onToggleLike}><Icon name="heart" size={21} /></button>
      </header>

      <div className="now-playing-content">
        <CoverArt cover={track.cover} title={track.title} artist={track.artist} className="now-playing-cover" />
        <section className="now-playing-track-info">
          <h1 id="now-playing-title" title={track.title}>{track.title}</h1>
          {artist && <p>{artist}</p>}
        </section>

        <section className="full-player" aria-label="Playback controls">
          <div className="full-progress">
            <input
              aria-label="Playback progress"
              type="range"
              min="0"
              max={duration || 100}
              value={Math.min(progress, duration || 100)}
              style={{ '--range-progress': playedPercent } as React.CSSProperties}
              onChange={handleSeek}
            />
            <div><span>{formatTime(progress)}</span><span>{duration ? formatTime(duration) : track.duration}</span></div>
          </div>
          <div className="full-player-controls">
            <button aria-label="Previous track" onClick={() => onPlayNext(-1)}><Icon name="previous" size={24} /></button>
            <button className="full-play-button" aria-label={playing ? 'Pause' : 'Play'} onClick={onTogglePlayback}><PlayingIndicator playing={playing} /></button>
            <button aria-label="Next track" onClick={() => onPlayNext(1)}><Icon name="next" size={24} /></button>
          </div>
        </section>
      </div>
      <p className="now-playing-footer">A soundtrack for this moment.</p>
    </main>
  )
}
