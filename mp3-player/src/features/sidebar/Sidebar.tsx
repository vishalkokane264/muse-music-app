import Icon from '../../lib/components/Icon'
import IconButton from '../../lib/components/IconButton'
import type { SidebarProps } from './interfaces'

export default function Sidebar({ query, likedCount, onQueryChange, onAddMusic }: SidebarProps) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" aria-label="Muse home"><span className="brand-mark"><span /><span /><span /></span><span>muse</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a className="nav-item active" href="#"><Icon name="home" />Home</a>
        <label className="search-nav"><Icon name="search" /><input aria-label="Search songs, artists, or albums" placeholder="Search" value={query} onChange={(event) => onQueryChange(event.target.value)} /></label>
        <a className="nav-item" href="#library"><Icon name="library" />Your library</a>
      </nav>
      <div className="sidebar-library">
        <div className="sidebar-heading"><span>Your collection</span><IconButton className="icon-button" icon="plus" size={18} label="Import MP3 files" onClick={onAddMusic} /></div>
        <button className="playlist-link"><span className="playlist-icon liked-icon"><Icon name="heart" size={17} /></span><span><strong>Liked songs</strong><small>{likedCount} tracks</small></span></button>
        <button className="playlist-link"><span className="playlist-icon playlist-purple">✦</span><span><strong>Late night drive</strong><small>Made for you</small></span></button>
        <button className="playlist-link"><span className="playlist-icon playlist-yellow">☼</span><span><strong>Soft focus</strong><small>Playlist · 18 songs</small></span></button>
      </div>
      <div className="sidebar-bottom"><span className="online-dot" /> Your music, your mood.</div>
    </aside>
  )
}
