import type { Track } from '../types/music'

export const starterTracks: Track[] = [
  { id: 1, title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We’re Dreaming', duration: '4:03', genre: 'Electronic', cover: 'cover-pink', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Golden Hour', artist: 'JVKE', album: 'this is what ____ feels like', duration: '3:29', genre: 'Pop', cover: 'cover-orange', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Weightless', artist: 'Arlo Parks', album: 'Collapsed in Sunbeams', duration: '3:41', genre: 'Indie', cover: 'cover-green', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: 'Sunset Lover', artist: 'Petit Biscuit', album: 'Presence', duration: '3:57', genre: 'Electronic', cover: 'cover-blue', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: 'Space Song', artist: 'Beach House', album: 'Depression Cherry', duration: '5:20', genre: 'Indie', cover: 'cover-violet', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
]

export const coverVariants = ['cover-pink', 'cover-orange', 'cover-green', 'cover-blue']

export const coverAccents: Record<string, string> = {
  'cover-pink': '#ed8ca8',
  'cover-orange': '#f1a15d',
  'cover-green': '#b3d789',
  'cover-blue': '#82c8e3',
  'cover-violet': '#c2a0e8',
}
