import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { formatTime } from '../../utils/formatTime'
import Icon from '../../lib/components/Icon'
import CoverArt from '../../lib/components/CoverArt'
import ScrollingText from '../../lib/components/ScrollingText'
import PlayingIndicator from '../../lib/components/PlayingIndicator'
import { coverAccents } from '../../data/tracks'
import type { PlayerBarProps } from './interfaces'

export default function PlayerBar({
  track, playing, shuffle, liked, progress, duration, onTogglePlayback, onPlayNext, onToggleShuffle, onToggleLike, onSeek, onVolumeChange, onShowDetails,
}: PlayerBarProps) {
  const [volume, setVolume] = useState(0.7)
  const updateVolume = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    onVolumeChange(nextVolume)
  }

  return (
    <footer className="player-bar">
      <div className="now-playing"><button className="now-playing-details" aria-label={`Show details for ${track.title}`} onClick={onShowDetails}><CoverArt cover={track.cover} title={track.title} artist={track.artist} className="player-cover" /><span className="now-playing-label"><strong><ScrollingText text={track.title} enabled={playing} /></strong><small>{track.artist}</small></span></button><button className={`like-button player-like ${liked ? 'liked' : ''}`} aria-label="Like current song" onClick={onToggleLike}><Icon name="heart" size={16} /></button></div>
      <div className="player-center" style={{ '--cover-accent': coverAccents[track.cover] ?? '#a4f05b' } as React.CSSProperties}>
        <div className="player-controls"><button aria-label={shuffle ? 'Turn shuffle off' : 'Turn shuffle on'} aria-pressed={shuffle} className={`secondary-control ${shuffle ? 'shuffle-active' : ''}`} onClick={onToggleShuffle}><Icon name="shuffle" size={16} /></button><button aria-label="Previous track" onClick={() => onPlayNext(-1)}><Icon name="previous" size={18} /></button><button className="main-play" aria-label={playing ? 'Pause' : 'Play'} onClick={onTogglePlayback}><PlayingIndicator playing={playing} /></button><button aria-label="Next track" onClick={() => onPlayNext(1)}><Icon name="next" size={18} /></button><button aria-label="Repeat" className="secondary-control"><Icon name="repeat" size={16} /></button></div>
        <div className="mobile-playing-indicator"><PlayingIndicator playing={playing} /></div>
        <div className="progress-row"><span>{formatTime(progress)}</span><input aria-label="Playback progress" type="range" min="0" max={duration || 100} value={Math.min(progress, duration || 100)} style={{ '--range-progress': `${duration ? (progress / duration) * 100 : 0}%`, '--cover-accent': coverAccents[track.cover] ?? '#a4f05b' } as React.CSSProperties} onChange={(event) => onSeek(Number(event.target.value))} /><span>{duration ? formatTime(duration) : track.duration}</span></div>
      </div>
      <div className="player-volume"><Icon name="volume" size={18} /><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} style={{ '--range-progress': `${volume * 100}%` } as React.CSSProperties} onChange={updateVolume} /></div>
    </footer>
  )
}
