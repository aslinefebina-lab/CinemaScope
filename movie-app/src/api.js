import { demoMovies } from './data'

const KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'
const hasKey = Boolean(KEY && KEY !== 'your_tmdb_api_key_here')

async function request(path) {
  if (!hasKey) throw new Error('TMDB API key is not configured')
  const response = await fetch(`${BASE}${path}${path.includes('?') ? '&' : '?'}api_key=${KEY}`)
  if (!response.ok) throw new Error(`TMDB request failed (${response.status})`)
  return response.json()
}

export async function getMovies(type = 'trending') {
  if (!hasKey) return demoMovies
  try {
    const paths = {
      trending: '/trending/movie/week',
      popular: '/movie/popular',
      top_rated: '/movie/top_rated',
      now_playing: '/movie/now_playing'
    }
    const data = await request(paths[type] || paths.trending)
    return data.results || demoMovies
  } catch {
    return demoMovies
  }
}

export async function searchMovies(query) {
  if (!query.trim()) return []
  if (!hasKey) return demoMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase()))
  try {
    const data = await request(`/search/movie?query=${encodeURIComponent(query)}`)
    return data.results || []
  } catch {
    return demoMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase()))
  }
}

export async function getMovie(id) {
  const demo = demoMovies.find(m => String(m.id) === String(id))
  if (!hasKey || demo) return demo || demoMovies[0]
  try {
    const [movie, videos, credits] = await Promise.all([
      request(`/movie/${id}`),
      request(`/movie/${id}/videos`),
      request(`/movie/${id}/credits`)
    ])
    const trailer = videos.results?.find(v => v.site === 'YouTube' && v.type === 'Trailer') ||
      videos.results?.find(v => v.site === 'YouTube')
    return { ...movie, videoKey: trailer?.key, cast: credits.cast?.slice(0, 8) || [] }
  } catch {
    return demo || demoMovies[0]
  }
}
