import { useState } from 'react'
import { Zap, Eye, EyeOff, ArrowRight } from 'lucide-react'
import type { Page } from '../App'

interface Props { navigate: (p: Page) => void }

export default function Login({ navigate }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setError('')
    setTimeout(() => { setLoading(false); navigate('dashboard') }, 1000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'radial-gradient(ellipse at 20% 50%, rgba(16,185,129,0.1) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(59,130,246,0.08) 0%, transparent 50%), #080d12' }}>
      {/* Left panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 440, position: 'relative' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'linear-gradient(135deg,#10b981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} color="white" fill="white" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>EcoWatt <span style={{ color: '#10b981' }}>AI</span></span>
          </div>

          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>Welcome back</h1>
          <p style={{ color: '#64748b', marginBottom: 32, fontSize: 15 }}>Sign in to your dashboard and keep saving.</p>

          {/* Social logins */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
            {['Google', 'GitHub'].map(provider => (
              <button key={provider} className="btn-secondary" style={{ flex: 1, fontSize: 14, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <span style={{ fontSize: 16 }}>{provider === 'Google' ? '🔵' : '⚫'}</span>
                {provider}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
            <span style={{ fontSize: 13, color: '#475569' }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#94a3b8' }}>Email address</label>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div style={{ marginBottom: 8, position: 'relative' }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#94a3b8' }}>Password</label>
              <input type={showPw ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: 44 }} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, bottom: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                {showPw ? <EyeOff size={16} color="#64748b" /> : <Eye size={16} color="#64748b" />}
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#94a3b8', cursor: 'pointer' }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ width: 'auto', cursor: 'pointer' }} />
                Remember me
              </label>
              <span style={{ fontSize: 13, color: '#10b981', cursor: 'pointer', fontWeight: 600 }}>Forgot password?</span>
            </div>
            {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#f87171', marginBottom: 16 }}>{error}</div>}
            <button className="btn-primary" type="submit" style={{ width: '100%', fontSize: 15, padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Signing in...' : <><span>Sign In</span><ArrowRight size={16} /></>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#64748b' }}>
            New to EcoWatt?{' '}
            <span style={{ color: '#10b981', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('signup')}>Create an account</span>
          </p>
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: '#475569', cursor: 'pointer' }} onClick={() => navigate('landing')}>
            ← Back to home
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.06))', borderLeft: '1px solid rgba(255,255,255,0.06)', padding: 60 }}>
        <div>
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=520&h=400&fit=crop&auto=format"
            alt="Solar energy dashboard illustration"
            style={{ borderRadius: 20, width: '100%', maxWidth: 480, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)' }}
          />
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>"Saving ₹52,000/year on electricity"</p>
            <p style={{ fontSize: 14, color: '#64748b' }}>Amit Desai · 8kW Solar + EcoWatt AI · Pune</p>
          </div>
        </div>
      </div>
    </div>
  )
}
