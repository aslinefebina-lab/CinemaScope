import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Clapperboard, Compass, Bookmark, Search, Sun, Moon, LogIn, LogOut, Menu, X, Film } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context'

export default function Layout({ children }) {
  const { theme, toggleTheme, user, signOut, watchlist } = useApp()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const links = [
    { to: '/', label: 'Discover', icon: Compass },
    { to: '/search', label: 'Search', icon: Search },
    { to: '/watchlist', label: 'My watchlist', icon: Bookmark, count: watchlist.length }
  ]
  const close = () => setOpen(false)
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Clapperboard size={20}/></span><span>CINEMA<span className="brand-light">SCOPE</span></span></Link>
      <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(({to,label,icon:Icon,count}) => <NavLink key={to} to={to} onClick={close} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17}/>{label}{count > 0 && <span className="nav-count">{count}</span>}</NavLink>)}
      </nav>
      <div className="top-actions">
        <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
        {user ? <button className="profile-chip" onClick={() => {signOut(); navigate('/')}} title="Sign out"><span className="avatar">{user.email[0].toUpperCase()}</span><span className="profile-email">{user.email.split('@')[0]}</span><LogOut size={15}/></button> : <Link to="/login" className="sign-in"><LogIn size={16}/> Sign in</Link>}
        <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer"><div className="footer-brand"><Film size={18}/> CINEMASCOPE</div><span>Find your next favorite story.</span><span className="footer-note">Movie data powered by TMDB when configured.</span></footer>
  </div>
}
