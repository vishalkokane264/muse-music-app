import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { coverVariants, starterTracks } from '../data/tracks'
import type { Track } from '../types/music'
import MusicLoadingOverlay from '../lib/components/MusicLoadingOverlay'
import '../App.css'

const Sidebar = lazy(() => import('../features/sidebar/Sidebar'))
const LibraryView = lazy(() => import('../features/library/LibraryView'))
const PlayerBar = lazy(() => import('../features/player/PlayerBar'))
const NowPlayingView = lazy(() => import('../features/player/NowPlayingView'))
const startupTrack = starterTracks[0]
const backgroundVolume = 0.08

export default function App() {
  const [tracks, setTracks] = useState<Track[]>([])
  const [current, setCurrent] = useState<Track>(startupTrack)
  const [playing, setPlaying] = useState(false)
  const [isTrackLoading, setIsTrackLoading] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [nowPlayingOpen, setNowPlayingOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [liked, setLiked] = useState<number[]>([])
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [backgroundPlaying, setBackgroundPlaying] = useState(false)
  const [libraryNotice, setLibraryNotice] = useState('')
  const audioRef = useRef<HTMLAudioElement>(null)
  const backgroundAudioRef = useRef<HTMLAudioElement>(null)
  const uploadRef = useRef<HTMLInputElement>(null)
  const folderUploadRef = useRef<HTMLInputElement>(null)
  const backgroundAttemptedRef = useRef(false)
  const backgroundPlayPendingRef = useRef(false)
  const backgroundPausedByUserRef = useRef(false)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.7
    if (backgroundAudioRef.current) backgroundAudioRef.current.volume = backgroundVolume
    folderUploadRef.current?.setAttribute('webkitdirectory', '')
  }, [])

  const visibleTracks = useMemo(() => tracks.filter((track) => {
    return `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query.toLowerCase())
  }), [tracks, query])

  const startBackgroundPlayback = useCallback(() => {
    const audio = backgroundAudioRef.current
    if (!audio || !audio.paused || backgroundPlayPendingRef.current || backgroundPausedByUserRef.current) return
    audio.volume = backgroundVolume
    backgroundPlayPendingRef.current = true
    void audio.play().then(() => {
      backgroundPlayPendingRef.current = false
      setLibraryNotice('')
    }).catch((error: unknown) => {
      backgroundPlayPendingRef.current = false
      if (error instanceof DOMException && error.name === 'AbortError') return
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setLibraryNotice('Tap anywhere to start music.')
      } else {
        console.warn('Could not play website background music.', error)
        setLibraryNotice('Could not start background music. Tap anywhere to retry.')
      }
    })
  }, [])

  const startTrack = useCallback((track: Track) => {
    backgroundAudioRef.current?.pause()
    setCurrent(track)
    setProgress(0)
    setPlaying(true)
    setIsTrackLoading(true)
    window.setTimeout(() => {
      const audio = audioRef.current
      if (audio) void audio.play().catch(() => {
        setPlaying(false)
        setIsTrackLoading(false)
        startBackgroundPlayback()
      })
    }, 0)
  }, [startBackgroundPlayback])

  const togglePlayback = useCallback(() => {
    if (!tracks.length && current.id === startupTrack.id) {
      const backgroundAudio = backgroundAudioRef.current
      if (!backgroundAudio) return
      if (backgroundAudio.paused) {
        backgroundPausedByUserRef.current = false
        startBackgroundPlayback()
      } else {
        backgroundPausedByUserRef.current = true
        backgroundAudio.pause()
      }
      return
    }

    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      setIsTrackLoading(false)
      startBackgroundPlayback()
    } else {
      backgroundAudioRef.current?.pause()
      setIsTrackLoading(true)
      void audio.play().then(() => setPlaying(true)).catch(() => {
        setPlaying(false)
        setIsTrackLoading(false)
        startBackgroundPlayback()
      })
    }
  }, [current.id, playing, startBackgroundPlayback, tracks.length])

  const playNext = useCallback((direction: number) => {
    if (!tracks.length) return
    if (shuffle && direction > 0 && tracks.length > 1) {
      const choices = tracks.filter((track) => track.id !== current.id)
      const randomTrack = choices[Math.floor(Math.random() * choices.length)]
      if (randomTrack) {
        startTrack(randomTrack)
        return
      }
    }
    const index = tracks.findIndex((track) => track.id === current.id)
    const next = (index + direction + tracks.length) % tracks.length
    startTrack(tracks[next])
  }, [current.id, shuffle, startTrack, tracks])

  const playRandomTrack = useCallback(() => {
    const choices = visibleTracks.filter((track) => track.id !== current.id)
    const candidates = choices.length ? choices : visibleTracks
    const randomTrack = candidates[Math.floor(Math.random() * candidates.length)]
    if (randomTrack) startTrack(randomTrack)
  }, [current.id, startTrack, visibleTracks])

  const handleUserInteraction = useCallback(() => {
    if (!tracks.length && !playing && !backgroundPausedByUserRef.current) {
      startBackgroundPlayback()
    }
  }, [playing, startBackgroundPlayback, tracks.length])

  useEffect(() => {
    if (!backgroundAudioRef.current || backgroundAttemptedRef.current) return
    backgroundAttemptedRef.current = true
    startBackgroundPlayback()
  }, [startBackgroundPlayback])

  const toggleShuffle = useCallback(() => {
    const enableShuffle = !shuffle
    setShuffle(enableShuffle)
    if (enableShuffle) playRandomTrack()
  }, [playRandomTrack, shuffle])

  const importAudioFiles = useCallback((files: File[], source: 'folder' | 'device') => {
    const mp3Files = files.filter((file) => file.type === 'audio/mpeg' || file.name.toLowerCase().endsWith('.mp3'))
    if (!mp3Files.length) {
      setLibraryNotice(source === 'folder' ? 'No MP3 files were found in that folder.' : 'No MP3 files were selected.')
      return
    }
    const imported = mp3Files.map((file, index): Track => ({
      id: Date.now() + index,
      title: file.name.replace(/\.mp3$/i, ''),
      artist: 'Your library',
      album: source === 'folder' ? 'Local folder' : 'Local files',
      duration: '—',
      genre: 'Your music',
      cover: coverVariants[index % coverVariants.length],
      src: URL.createObjectURL(file),
    }))
    setTracks((existing) => [...imported, ...existing])
    const folderName = source === 'folder' ? mp3Files[0].webkitRelativePath.split('/')[0] : 'your device'
    setLibraryNotice(`${imported.length} MP3${imported.length === 1 ? '' : 's'} loaded from ${folderName}.`)
    startTrack(imported[Math.floor(Math.random() * imported.length)])
  }, [startTrack])

  const importTracks = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    importAudioFiles(Array.from(event.target.files ?? []), 'device')
    event.target.value = ''
  }, [importAudioFiles])

  const importFolder = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    importAudioFiles(Array.from(event.target.files ?? []), 'folder')
    event.target.value = ''
  }, [importAudioFiles])

  const toggleLike = useCallback((id: number) => {
    setLiked((currentLikes) => currentLikes.includes(id) ? currentLikes.filter((item) => item !== id) : [...currentLikes, id])
  }, [])

  const seek = useCallback((time: number) => {
    setProgress(time)
    const audio = current.id === startupTrack.id ? backgroundAudioRef.current : audioRef.current
    if (audio) audio.currentTime = time
  }, [current.id])

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [])

  const addMusic = useCallback(() => uploadRef.current?.click(), [])
  const chooseFolder = useCallback(() => folderUploadRef.current?.click(), [])
  const showDetails = useCallback(() => setNowPlayingOpen(true), [])
  const closeNowPlaying = useCallback(() => setNowPlayingOpen(false), [])

  return (
    <div className={`app-shell ${nowPlayingOpen ? 'now-playing-open' : ''}`} onClickCapture={handleUserInteraction}>
      <Suspense fallback={<div className="feature-loading" aria-label="Loading music player" />}>
        <Sidebar query={query} likedCount={liked.length} onQueryChange={setQuery} onAddMusic={addMusic} />
        <LibraryView tracks={visibleTracks} discoveryTracks={tracks} currentTrack={current} playing={playing} liked={liked} query={query} onQueryChange={setQuery} onPlayTrack={startTrack} onTogglePlayback={togglePlayback} onToggleLike={toggleLike} onAddMusic={addMusic} onChooseFolder={chooseFolder} onRandomPlay={playRandomTrack} onShowDetails={showDetails} libraryNotice={libraryNotice} />
        <PlayerBar track={current} playing={current.id === startupTrack.id ? backgroundPlaying : playing} shuffle={shuffle} liked={liked.includes(current.id)} progress={progress} duration={duration} onTogglePlayback={togglePlayback} onPlayNext={playNext} onToggleShuffle={toggleShuffle} onToggleLike={() => toggleLike(current.id)} onSeek={seek} onVolumeChange={setVolume} onShowDetails={showDetails} />
      </Suspense>
      {nowPlayingOpen && <Suspense fallback={null}><NowPlayingView track={current} playing={current.id === startupTrack.id ? backgroundPlaying : playing} liked={liked.includes(current.id)} progress={progress} duration={duration} onTogglePlayback={togglePlayback} onPlayNext={playNext} onToggleLike={() => toggleLike(current.id)} onSeek={seek} onClose={closeNowPlaying} /></Suspense>}
      <audio ref={backgroundAudioRef} src={startupTrack.src} loop aria-hidden="true" onTimeUpdate={(event) => { if (current.id === startupTrack.id) setProgress(event.currentTarget.currentTime) }} onLoadedMetadata={(event) => { if (current.id === startupTrack.id) setDuration(event.currentTarget.duration) }} onPlaying={() => setBackgroundPlaying(true)} onPause={() => setBackgroundPlaying(false)} onError={() => setBackgroundPlaying(false)} />
      <audio ref={audioRef} src={current.id === startupTrack.id ? undefined : current.src} onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onEnded={() => playNext(1)} onWaiting={() => { if (playing) setIsTrackLoading(true) }} onCanPlay={() => setIsTrackLoading(false)} onPlaying={() => { backgroundAudioRef.current?.pause(); setPlaying(true); setIsTrackLoading(false) }} onError={() => { setPlaying(false); setIsTrackLoading(false); startBackgroundPlayback() }} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      {isTrackLoading && <MusicLoadingOverlay trackTitle={current.title} />}
      <input ref={uploadRef} className="visually-hidden" type="file" accept=".mp3,audio/mpeg" multiple onChange={importTracks} />
      <input ref={folderUploadRef} className="visually-hidden" type="file" accept=".mp3,audio/mpeg" multiple onChange={importFolder} />
    </div>
  )
}
