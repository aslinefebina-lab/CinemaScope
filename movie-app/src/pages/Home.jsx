import { useEffect, useState } from 'react'
import { ArrowRight, Play, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getMovies } from '../api'
import { imageUrl } from '../data'
import Section from '../components/Section'

export default function Home() {
  const [trending, setTrending] = useState([])
  const [popular, setPopular] = useState([])
  const [top, setTop] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let live = true
    Promise.all([getMovies('trending'), getMovies('popular'), getMovies('top_rated')]).then(([a,b,c]) => {
      if (live) { setTrending(a); setPopular(b); setTop(c); setLoading(false) }
    })
    return () => { live = false }
  }, [])
  const featured = trending[0]
  return <div className="page-content">
    <section className="hero">
      <div className="hero-backdrop" style={featured?.backdrop_path ? {backgroundImage:`var(--hero-overlay), url(${imageUrl(featured.backdrop_path,'original')})`} : {}}/>
      <div className="hero-content">
        <div className="hero-kicker"><span className="live-dot"/><span>YOUR MOVIE UNIVERSE</span><span className="kicker-line"/></div>
        <h1>Stories worth<br/><span className="gradient-text">staying in for.</span></h1>
        <p className="hero-copy">Discover films that move you. Explore what’s trending, find hidden gems, and build a watchlist for your next movie night.</p>
        <div className="hero-actions"><Link to={featured ? `/movie/${featured.id}` : '/search'} className="primary-button"><Play size={16} fill="currentColor"/> Explore featured</Link><Link to="/search" className="secondary-button">Discover movies <ArrowRight size={16}/></Link></div>
        <div className="hero-stats"><div><strong>01</strong><span>Discover</span></div><div><strong>02</strong><span>Save favorites</span></div><div><strong>03</strong><span>Press play</span></div></div>
      </div>
      <div className="hero-side-note"><Sparkles size={14}/> CURATED FOR YOUR NEXT MOVIE NIGHT</div>
    </section>
    {loading ? <div className="loading-state"><span className="spinner"/> Finding your next favorite…</div> : <>
      <Section title="Trending now" subtitle="THE BUZZ" movies={trending} to="/search"/>
      <Section title="Popular picks" subtitle="CROWD FAVORITES" movies={popular}/>
      <Section title="Top rated" subtitle="THE ALL-TIME GREATS" movies={top}/>
    </>}
    <div className="discovery-banner"><div className="banner-icon"><TrendingUp/></div><div><p className="eyebrow">THE NEXT GREAT WATCH</p><h3>Not sure what to watch?</h3><p>Explore the catalogue and let your next favorite find you.</p></div><Link to="/search" className="banner-link">Browse movies <ArrowRight size={16}/></Link></div>
  </div>
}
