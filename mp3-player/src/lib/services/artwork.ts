interface ITunesTrack {
  artworkUrl100?: string
}

interface ITunesSearchResponse {
  results: ITunesTrack[]
}

const artworkLookups = new Map<string, Promise<string | null>>()
const visibilityCallbacks = new Map<Element, () => void>()

const artworkObserver = typeof IntersectionObserver === 'undefined'
  ? null
  : new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const callback = visibilityCallbacks.get(entry.target)
      if (!callback) return
      visibilityCallbacks.delete(entry.target)
      artworkObserver?.unobserve(entry.target)
      callback()
    })
  }, { rootMargin: '250px' })

export function loadWhenNearViewport(element: Element, callback: () => void): () => void {
  if (!artworkObserver) {
    callback()
    return () => undefined
  }

  visibilityCallbacks.set(element, callback)
  artworkObserver.observe(element)
  return () => {
    visibilityCallbacks.delete(element)
    artworkObserver.unobserve(element)
  }
}

export function findAlbumArtwork(title: string, artist: string): Promise<string | null> {
  const searchTerm = [artist === 'Your library' ? '' : artist, title].filter(Boolean).join(' ').trim()
  const cacheKey = searchTerm.toLowerCase()
  const cachedLookup = artworkLookups.get(cacheKey)
  if (cachedLookup) return cachedLookup

  const query = new URLSearchParams({ term: searchTerm, entity: 'song', limit: '1' })
  const lookup = fetch(`https://itunes.apple.com/search?${query.toString()}`)
    .then((response) => {
      if (!response.ok) throw new Error(`Artwork search failed with status ${response.status}`)
      return response.json() as Promise<ITunesSearchResponse>
    })
    .then((result) => result.results[0]?.artworkUrl100?.replace(/100x100bb/, '600x600bb') ?? null)
    .catch((error: unknown) => {
      artworkLookups.delete(cacheKey)
      console.warn(`Could not find artwork for "${searchTerm}".`, error)
      return null
    })

  artworkLookups.set(cacheKey, lookup)
  return lookup
}
