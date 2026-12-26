import type { Track } from '../../types/music'

export interface LibraryViewProps {
  tracks: Track[]
  discoveryTracks: Track[]
  currentTrack: Track
  playing: boolean
  liked: number[]
  query: string
  onQueryChange: (query: string) => void
  onPlayTrack: (track: Track) => void
  onTogglePlayback: () => void
  onToggleLike: (id: number) => void
  onAddMusic: () => void
  onChooseFolder: () => void
  onRandomPlay: () => void
  onShowDetails: () => void
  libraryNotice: string
}

export interface TrackRowProps {
  track: Track
  index: number
  isCurrent: boolean
  playing: boolean
  isLiked: boolean
  onPlayTrack: (track: Track) => void
  onTogglePlayback: () => void
  onToggleLike: (id: number) => void
  onShowDetails: () => void
}
