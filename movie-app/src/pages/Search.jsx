import { useEffect, useMemo, useState } from 'react'
import { Search as SearchIcon, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react'
import { searchMovies, getMovies } from '../api'
import { genres } from '../data'
import MovieCard from '../components/MovieCard'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState('popular')
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    let active = true
    const timer = setTimeout(async () => {
      setLoading(true)
      const data = query.trim() ? await searchMovies(query) : await getMovies('trending')
      if (active) { setResults(data); setLoading(false) }
    }, 250)
    return () => { active = false; clearTimeout(timer) }
  }, [query])
  const filtered = useMemo(() => {
    const genreIds = { Action:28, Adventure:12, Animation:16, Comedy:35, Crime:80, Documentary:99, Drama:18, Family:10751, Fantasy:14, History:36, Horror:27, Music:10402, Mystery:9648, Romance:10749, 'Science Fiction':878, Thriller:53 }
    const list = results.filter(m => genre === 'All' || (m.genres || []).includes(genre) || (m.genre_ids || []).includes(genreIds[genre]))
    return [...list].sort((a,b) => sort === 'rating' ? (b.vote_average||0)-(a.vote_average||0) : sort === 'newest' ? (b.release_date||'').localeCompare(a.release_date||'') : 0)
  }, [results, genre, sort])
  return <div className="page-content inner-page">
    <div className="page-intro"><p className="eyebrow">FIND YOUR NEXT FAVORITE</p><h1>Explore <span className="gradient-text">movies.</span></h1><p>Search the catalogue, filter by genre, and follow the stories that catch your eye.</p></div>
    <div className="search-toolbar"><div className="search-box"><SearchIcon size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by movie title…" autoFocus/>{query && <button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div><label className="sort-select"><ArrowUpDown size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Popular</option><option value="rating">Highest rated</option><option value="newest">Newest</option></select></label></div>
    <div className="filter-row"><span className="filter-label"><SlidersHorizontal size={15}/> GENRE</span><div className="genre-pills"><button className={genre==='All'?'selected':''} onClick={()=>setGenre('All')}>All</button>{genres.map(g=><button key={g} className={genre===g?'selected':''} onClick={()=>setGenre(g)}>{g}</button>)}</div></div>
    <div className="results-heading"><h2>{query ? 'Search results' : 'Trending discoveries'}</h2><span>{filtered.length} titles</span></div>
    {loading ? <div className="loading-state"><span className="spinner"/> Searching…</div> : filtered.length ? <div className="movie-grid">{filtered.map(m=><MovieCard key={m.id} movie={m}/>)}</div> : <div className="empty-state"><SearchIcon size={30}/><h3>No movies found</h3><p>Try another title or clear your genre filter.</p><button className="secondary-button" onClick={()=>{setQuery('');setGenre('All')}}>Clear filters</button></div>}
  </div>
}
