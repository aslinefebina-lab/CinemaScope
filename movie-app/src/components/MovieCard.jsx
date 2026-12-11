import { Link } from 'react-router-dom'
import { Bookmark, Star, Calendar } from 'lucide-react'
import { imageUrl, posterFallbackUrl } from '../data'
import { useApp } from '../context'

export default function MovieCard({ movie }) {
  const { toggleWatchlist, isSaved } = useApp()
  const saved = isSaved(movie.id)
  const year = movie.release_date?.slice(0, 4) || '—'
  return <article className="movie-card">
    <Link to={`/movie/${movie.id}`} className="poster-wrap">
      <img src={movie.poster_path ? imageUrl(movie.poster_path) : posterFallbackUrl(movie)} alt={`${movie.title} poster`} loading="lazy" onError={e => {
        const img = e.currentTarget
        if (!img.dataset.fallback) { img.dataset.fallback = 'true'; img.src = posterFallbackUrl(movie) }
      }}/>

      <div className="poster-overlay"><span className="view-details">View details</span></div>
    </Link>
    <button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => toggleWatchlist(movie)} aria-label={saved ? 'Remove from watchlist' : 'Add to watchlist'}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
    <div className="movie-info">
      <Link to={`/movie/${movie.id}`} className="movie-title">{movie.title}</Link>
      <div className="movie-meta"><span><Calendar size={12}/>{year}</span><span className="rating"><Star size={12} fill="currentColor"/>{Number(movie.vote_average || 0).toFixed(1)}</span></div>
    </div>
  </article>
}
