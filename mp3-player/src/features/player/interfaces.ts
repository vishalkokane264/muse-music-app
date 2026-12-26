import type { Track } from '../../types/music'

export interface PlayerBarProps {
  track: Track
  playing: boolean
  shuffle: boolean
  liked: boolean
  progress: number
  duration: number
  onTogglePlayback: () => void
  onPlayNext: (direction: number) => void
  onToggleShuffle: () => void
  onToggleLike: () => void
  onSeek: (time: number) => void
  onVolumeChange: (volume: number) => void
  onShowDetails: () => void
}

export interface NowPlayingViewProps {
  track: Track
  playing: boolean
  liked: boolean
  progress: number
  duration: number
  onTogglePlayback: () => void
  onPlayNext: (direction: number) => void
  onToggleLike: () => void
  onSeek: (time: number) => void
  onClose: () => void
}
