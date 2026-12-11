import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Watchlist from './pages/Watchlist'
import Details from './pages/Details'
import Login from './pages/Login'

function ProtectedLogin() {
  const { user } = useApp()
  return user ? <Navigate to="/" replace/> : <Login/>
}
function AppRoutes() {
  return <Routes>
    <Route path="/login" element={<ProtectedLogin/>}/>
    <Route path="/" element={<Layout><Home/></Layout>}/>
    <Route path="/search" element={<Layout><Search/></Layout>}/>
    <Route path="/watchlist" element={<Layout><Watchlist/></Layout>}/>
    <Route path="/movie/:id" element={<Layout><Details/></Layout>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}
export default function App() {
  return <AppProvider><AppRoutes/></AppProvider>
}
