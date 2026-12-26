import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { findAlbumArtwork, loadWhenNearViewport } from '../services/artwork'

interface CoverArtProps {
  cover: string
  title: string
  artist: string
  className?: string
}

interface CoverState {
  key: string
  url: string | null
  loaded: boolean
}

export default function CoverArt({ cover, title, artist, className = '' }: CoverArtProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const artworkKey = `${artist}:${title}`
  const [coverState, setCoverState] = useState<CoverState>({ key: '', url: null, loaded: false })
  const currentState = coverState.key === artworkKey ? coverState : { key: artworkKey, url: null, loaded: false }

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    let active = true
    const stopObserving = loadWhenNearViewport(element, () => {
      void findAlbumArtwork(title, artist).then((url) => {
        if (active) setCoverState({ key: artworkKey, url, loaded: false })
      })
    })

    return () => {
      active = false
      stopObserving()
    }
  }, [artworkKey, artist, title])

  const handleImageError = () => {
    console.warn(`Could not load album artwork for "${title}".`)
    setCoverState((state) => state.key === artworkKey ? { ...state, url: null, loaded: false } : state)
  }

  return (
    <span ref={containerRef} className={`cover-art ${cover} ${className} ${currentState.loaded ? 'has-cover' : ''}`} aria-hidden="true">
      {!currentState.loaded && <span className="cover-shape"><Icon name="music" /></span>}
      {currentState.url && <img className="cover-image" src={currentState.url} alt="" loading="lazy" onLoad={() => setCoverState((state) => state.key === artworkKey ? { ...state, loaded: true } : state)} onError={handleImageError} />}
    </span>
  )
}
