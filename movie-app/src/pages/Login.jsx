import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Clapperboard, Mail, Lock, ArrowRight } from 'lucide-react'
import { useApp } from '../context'

export default function Login() {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const { signIn } = useApp()
  const navigate = useNavigate()
  const submit = e => { e.preventDefault(); const result=signIn(email,password); if(result)setError(result); else navigate('/') }
  return <div className="auth-page"><div className="auth-card"><Link to="/" className="brand auth-brand"><span className="brand-mark"><Clapperboard size={20}/></span><span>CINEMA<span className="brand-light">SCOPE</span></span></Link><p className="eyebrow">WELCOME BACK</p><h1>Your next story<br/>starts here.</h1><p className="auth-description">Sign in or create a demo account to personalize your movie journey.</p><form onSubmit={submit}><label>Email address</label><div className="input-wrap"><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div><label>Password</label><div className="input-wrap"><Lock size={17}/><input type="password" required minLength="4" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 4 characters"/></div>{error && <p className="form-error">{error}</p>}<button className="primary-button auth-submit" type="submit">Continue <ArrowRight size={16}/></button></form><p className="auth-footnote">Demo only — do not use a real password. Your demo account is stored in this browser.</p><Link to="/" className="back-link auth-back">← Back to CinemaScope</Link></div></div>
}
