import { memo, useState } from 'react'
import Icon from '../../lib/components/Icon'
import CoverArt from '../../lib/components/CoverArt'
import AmbientBackdrop from '../../lib/components/AmbientBackdrop'
import ScrollingText from '../../lib/components/ScrollingText'
import type { LibraryViewProps, TrackRowProps } from './interfaces'

const TrackRow = memo(function TrackRow({
  track, index, isCurrent, playing, isLiked, onPlayTrack, onTogglePlayback, onToggleLike, onShowDetails,
}: TrackRowProps) {
  const play = () => isCurrent ? onTogglePlayback() : onPlayTrack(track)

  return (
    <div className={`track-row ${isCurrent ? 'is-current' : ''}`} onDoubleClick={play}>
      <button className="row-number" aria-label={`Play ${track.title}`} onClick={play}>
        {isCurrent && playing ? <Icon name="pause" size={15} /> : isCurrent ? <Icon name="play" size={15} /> : <span>{String(index + 1).padStart(2, '0')}</span>}
      </button>
      <button className="track-title-cell" onClick={() => isCurrent ? onShowDetails() : onPlayTrack(track)}>
        <CoverArt cover={track.cover} title={track.title} artist={track.artist} />
        <span className="track-label"><strong><ScrollingText text={track.title} enabled={isCurrent && playing} /></strong><small>{track.artist}</small></span>
      </button>
      <span className="album-name">{track.album}</span>
      <span className="genre-name">{track.genre}</span>
      <span className="track-actions"><button className={`like-button ${isLiked ? 'liked' : ''}`} aria-label={isLiked ? 'Unlike song' : 'Like song'} onClick={() => onToggleLike(track.id)}><Icon name="heart" size={16} /></button><span className="track-duration">{track.duration}</span></span>
    </div>
  )
})

export default function LibraryView({
  tracks, discoveryTracks, currentTrack, playing, liked, query, onQueryChange, onPlayTrack, onTogglePlayback, onToggleLike, onAddMusic,
  onChooseFolder, onRandomPlay, onShowDetails, libraryNotice,
}: LibraryViewProps) {
  const [borderDurations] = useState(() => ({
    main: `${Math.round(8000 + Math.random() * 8000)}ms`,
    small: `${Math.round(8000 + Math.random() * 8000)}ms`,
  }))
  const marqueeDuration = Math.max(42, discoveryTracks.length * 5)

  return (
    <main className="main-content" id="library">
      <AmbientBackdrop />
      <header className="topbar">
        <div className="history-buttons"><button aria-label="Go back">‹</button><button aria-label="Go forward">›</button></div>
        <label className="mobile-search"><Icon name="search" size={17} /><input aria-label="Search songs, artists, or albums" placeholder="Search your music" value={query} onChange={(event) => onQueryChange(event.target.value)} /></label>
        <div className="topbar-right"><span className="plan-badge">MUSIC FOR EVERY MOMENT</span><button className="avatar" aria-label="Profile">M</button></div>
      </header>
      <div className="content-scroll">
        <section className="greeting">
          <h1>Good music.<br /><span>Good mood.</span></h1>
          <p className="greeting-copy">Find your next favorite, or let the moment find you.</p>
          <p className="greeting-tagline">Little moments. Beautifully on repeat.</p>
        </section>
        {discoveryTracks.length > 0 && <section className="discovery-section" aria-label="Featured music">
          <div className="discovery-heading"><div><p className="eyebrow">A FEW THINGS TO FEEL</p><h2>Press play on a mood</h2></div><span>Curated for your day <span aria-hidden="true">✳</span></span></div>
          <div className="discovery-viewport">
            <div className="discovery-track" role="list" style={{ '--marquee-duration': `${marqueeDuration}s` } as React.CSSProperties}>
              {[...discoveryTracks, ...discoveryTracks].map((track, index) => (
                <button className="discovery-card" key={`${track.id}-${index}`} role="listitem" tabIndex={index >= discoveryTracks.length ? -1 : 0} aria-hidden={index >= discoveryTracks.length} onClick={() => onPlayTrack(track)}>
                  <CoverArt cover={track.cover} title={track.title} artist={track.artist} className="discovery-cover" />
                  <span className="discovery-overlay" />
                  <span className="discovery-card-copy"><span>{track.genre} · FEATURED</span><strong title={track.title}>{track.title}</strong><small title={track.artist}>{track.artist}</small></span>
                  <span className="discovery-play" aria-hidden="true"><Icon name="play" size={17} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>}
        <section className="featured-row" aria-label="Featured playlists">
          <article className="feature-card feature-card-main" style={{ '--border-duration': borderDurations.main } as React.CSSProperties}>
            <div className="feature-copy"><span className="eyebrow">MOOD OF THE MOMENT</span><h2>In your<br />own orbit</h2><p>A little space to breathe, a lot to feel.</p><button className="round-play" aria-label="Play featured track" onClick={() => tracks[0] && onPlayTrack(tracks[0])}><Icon name="play" size={18} /></button></div>
            <div className="orbit-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-planet" /><span className="orbit-star">✦</span></div>
          </article>
          <article className="feature-card feature-card-small" style={{ '--border-duration': borderDurations.small } as React.CSSProperties}><div className="small-art small-art-sun"><span>☼</span></div><div><span className="eyebrow">A LITTLE BRIGHTER</span><h3>Easy mornings</h3><p>Warm sounds for slow starts.</p><button className="text-play" onClick={() => tracks[0] && onPlayTrack(tracks[Math.min(1, tracks.length - 1)])}><Icon name="play" size={13} /> Play mix</button></div></article>
        </section>
        <section className="tracks-section">
          <div className="section-heading"><div><p className="eyebrow">MADE FOR YOUR MOMENTS</p><h2>{query ? 'Search results' : 'Your listening mix'}</h2></div><div className="section-actions"><button className="random-button" onClick={onRandomPlay} disabled={!tracks.length}><Icon name="shuffle" size={15} /> Random play</button><button className="folder-button" onClick={onChooseFolder}><Icon name="folder" size={15} /> Choose folder</button><button className="upload-button" onClick={onAddMusic}><Icon name="upload" size={16} /> Add music</button></div></div>
          {libraryNotice && <p className="library-notice" role="status">{libraryNotice}</p>}
          {tracks.length ? <div className="track-table">
            <div className="table-head"><span>#</span><span>Title</span><span>Album</span><span>Genre</span><span aria-label="Duration"><Icon name="clock" size={15} /></span></div>
            {tracks.map((track, index) => <TrackRow key={track.id} track={track} index={index} isCurrent={currentTrack.id === track.id} playing={playing} isLiked={liked.includes(track.id)} onPlayTrack={onPlayTrack} onTogglePlayback={onTogglePlayback} onToggleLike={onToggleLike} onShowDetails={onShowDetails} />)}
          </div> : <div className="empty-state"><span className="empty-icon"><Icon name="search" size={24} /></span><strong>{query ? 'No songs found' : 'Your playlist is empty'}</strong><span>{query ? 'Try another title, artist, or album.' : 'Add MP3s or choose a folder to start listening.'}</span></div>}
        </section>
        <footer className="page-footer"><span>Made for the way you listen.</span><button onClick={onAddMusic}>Bring your MP3s <span>↗</span></button></footer>
      </div>
    </main>
  )
}
