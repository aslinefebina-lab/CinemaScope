import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Bookmark, Calendar, Clock, Play, Star } from 'lucide-react'
import { getMovie } from '../api'
import { imageUrl, posterFallbackUrl } from '../data'
import { useApp } from '../context'
import Section from '../components/Section'

export default function Details() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [related, setRelated] = useState([])
  const [showTrailer, setShowTrailer] = useState(false)
  const { toggleWatchlist, isSaved } = useApp()
  useEffect(() => { let active=true; getMovie(id).then(m=>{if(active)setMovie(m)}); return ()=>{active=false} }, [id])
  if (!movie) return <div className="loading-state"><span className="spinner"/> Loading movie details…</div>
  const saved = isSaved(movie.id)
  const genres = movie.genres?.map(g=>typeof g === 'string' ? g : g.name) || []
  return <div className="detail-page">
    <div className="detail-backdrop" style={movie.backdrop_path ? {backgroundImage:`var(--hero-overlay),url(${imageUrl(movie.backdrop_path,'original')})`} : {}}/>
    <div className="detail-content">
      <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to discover</Link>
      <div className="detail-layout">
        <div className="detail-poster poster-wrap"><img src={movie.poster_path ? imageUrl(movie.poster_path) : posterFallbackUrl(movie)} alt={`${movie.title} poster`} onError={e => {
          const img = e.currentTarget
          if (!img.dataset.fallback) { img.dataset.fallback = 'true'; img.src = posterFallbackUrl(movie) }
        }}/></div>
        <div className="detail-copy">
          <p className="eyebrow">MOVIE SPOTLIGHT</p><h1>{movie.title}</h1>
          <div className="detail-meta"><span className="rating"><Star size={15} fill="currentColor"/>{Number(movie.vote_average||0).toFixed(1)} <small>/ 10</small></span><span><Calendar size={14}/>{movie.release_date?.slice(0,4)||'—'}</span>{movie.runtime && <span><Clock size={14}/>{movie.runtime} min</span>}</div>
          <div className="detail-genres">{genres.map(g=><span key={g}>{g}</span>)}</div>
          <h3>Overview</h3><p className="overview">{movie.overview || 'No overview is available for this title yet.'}</p>
          <div className="detail-actions"><button className="primary-button" onClick={()=>setShowTrailer(true)}><Play size={16} fill="currentColor"/> Watch trailer</button><button className={`secondary-button ${saved?'is-saved':''}`} onClick={()=>toggleWatchlist(movie)}><Bookmark size={16} fill={saved?'currentColor':'none'}/>{saved?'Saved to watchlist':'Add to watchlist'}</button></div>
          {movie.cast?.length > 0 && <div className="cast-block"><h3>Top cast</h3><div className="cast-list">{movie.cast.slice(0,5).map(person=><span key={person.id}>{person.name}</span>)}</div></div>}
        </div>
      </div>
      {showTrailer && <div className="modal-backdrop" onClick={()=>setShowTrailer(false)}><div className="trailer-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><strong>{movie.title} — Trailer</strong><button onClick={()=>setShowTrailer(false)}>✕</button></div>{movie.videoKey ? <iframe src={`https://www.youtube-nocookie.com/embed/${movie.videoKey}?autoplay=1`} title={`${movie.title} trailer`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/> : <div className="no-trailer">Trailer not available. Add a TMDB API key to load official video results.</div>}</div></div>}
      <div className="detail-extra"><Section title="More to explore" subtitle="KEEP DISCOVERING" movies={related}/></div>
    </div>
  </div>
}
