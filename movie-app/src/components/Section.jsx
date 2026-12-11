import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import MovieCard from './MovieCard'

export default function Section({ title, subtitle, movies, to, limit = 6 }) {
  if (!movies?.length) return null
  return <section className="movie-section">
    <div className="section-heading"><div><p className="eyebrow">{subtitle}</p><h2>{title}</h2></div>{to && <Link to={to} className="see-all">Explore <ChevronRight size={16}/></Link>}</div>
    <div className="movie-grid">{movies.slice(0, limit).map(movie => <MovieCard key={movie.id} movie={movie}/>)}</div>
  </section>
}
