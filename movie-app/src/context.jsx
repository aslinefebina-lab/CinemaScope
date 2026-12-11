import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function AppProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => read('cinema-watchlist', []))
  const [theme, setTheme] = useState(() => read('cinema-theme', 'dark'))
  const [user, setUser] = useState(() => read('cinema-user', null))

  useEffect(() => localStorage.setItem('cinema-watchlist', JSON.stringify(watchlist)), [watchlist])
  useEffect(() => {
    localStorage.setItem('cinema-theme', JSON.stringify(theme))
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => localStorage.setItem('cinema-user', JSON.stringify(user)), [user])

  const value = useMemo(() => ({
    watchlist, theme, user,
    toggleWatchlist: movie => setWatchlist(old => old.some(m => m.id === movie.id)
      ? old.filter(m => m.id !== movie.id) : [...old, movie]),
    isSaved: id => watchlist.some(m => String(m.id) === String(id)),
    toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark'),
    signIn: (email, password) => {
      if (!email.includes('@') || password.length < 4) return 'Enter a valid email and a password with at least 4 characters.'
      const accounts = read('cinema-accounts', [])
      const existing = accounts.find(a => a.email.toLowerCase() === email.toLowerCase())
      if (existing && existing.password !== password) return 'That password does not match this demo account.'
      if (!existing) localStorage.setItem('cinema-accounts', JSON.stringify([...accounts, { email, password }]))
      setUser({ email })
      return null
    },
    signOut: () => setUser(null)
  }), [watchlist, theme, user])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
