import { Bookmark, Clapperboard, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context'
import MovieCard from '../components/MovieCard'

export default function Watchlist() {
  const { watchlist } = useApp()
  return <div className="page-content inner-page">
    <div className="page-intro"><p className="eyebrow">YOUR PERSONAL COLLECTION</p><h1>My <span className="gradient-text">watchlist.</span></h1><p>Your next movie night starts here. Saved titles stay here even after you refresh.</p></div>
    <div className="watchlist-summary"><div className="watchlist-icon"><Bookmark/></div><div><strong>{watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'} saved</strong><span>Curated by you, ready when you are.</span></div></div>
    {watchlist.length ? <div className="movie-grid">{watchlist.map(m=><MovieCard key={m.id} movie={m}/>)}</div> : <div className="empty-state"><Clapperboard size={34}/><h3>Your watchlist is waiting</h3><p>Save movies you want to watch and they’ll appear here.</p><Link className="primary-button" to="/search">Discover movies</Link></div>}
  </div>
}
