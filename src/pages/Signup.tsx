import { useState } from 'react'
import { Zap, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { Page } from '../App'

interface Props { navigate: (p: Page) => void }

const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong']
const strengthColors = ['', '#ef4444', '#f59e0b', '#3b82f6', '#10b981']

function getStrength(pw: string) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

export default function Signup({ navigate }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const strength = getStrength(password)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); navigate('dashboard') }, 1000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'radial-gradient(ellipse at 80% 50%, rgba(16,185,129,0.1) 0%, transparent 60%), radial-gradient(ellipse at 20% 20%, rgba(59,130,246,0.08) 0%, transparent 50%), #080d12' }}>
      {/* Left panel illustration */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(16,185,129,0.07), rgba(59,130,246,0.05))', borderRight: '1px solid rgba(255,255,255,0.06)', padding: 60 }}>
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=520&h=380&fit=crop&auto=format"
          alt="Rooftop solar panels at sunset"
          style={{ borderRadius: 20, width: '100%', maxWidth: 460, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 36 }}
        />
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Join India's Green Energy Revolution</h3>
          <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, maxWidth: 380 }}>52,000+ households and SMEs use EcoWatt AI to forecast consumption, calculate solar ROI, and slash electricity bills.</p>
        </div>
        <div style={{ display: 'flex', gap: 20, marginTop: 32 }}>
          {['Free 30-day trial', 'No credit card needed', 'Cancel anytime'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748b' }}>
              <CheckCircle2 size={13} color="#10b981" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 440, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'linear-gradient(135deg,#10b981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} color="white" fill="white" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>EcoWatt <span style={{ color: '#10b981' }}>AI</span></span>
          </div>

          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, letterSpacing: '-0.02em' }}>Create your account</h1>
          <p style={{ color: '#64748b', marginBottom: 32, fontSize: 15 }}>Start your free 30-day trial. No credit card required.</p>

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
            <span style={{ fontSize: 13, color: '#475569' }}>or sign up with email</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#94a3b8' }}>Full name</label>
              <input placeholder="Ravi Sharma" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#94a3b8' }}>Email address</label>
              <input type="email" placeholder="ravi@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#94a3b8' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  {showPw ? <EyeOff size={16} color="#64748b" /> : <Eye size={16} color="#64748b" />}
                </button>
              </div>
              {password.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? strengthColors[strength] : 'rgba(255,255,255,0.1)', transition: 'background 0.2s' }} />
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: strengthColors[strength], fontWeight: 600 }}>{strengthLabels[strength]}</div>
                </div>
              )}
            </div>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 24, cursor: 'pointer', fontSize: 13, color: '#94a3b8' }}>
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ width: 'auto', marginTop: 2, cursor: 'pointer' }} />
              I agree to the <span style={{ color: '#10b981' }}>Terms of Service</span> and <span style={{ color: '#10b981' }}>Privacy Policy</span>
            </label>
            <button className="btn-primary" type="submit" style={{ width: '100%', fontSize: 15, padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: (loading || !agreed) ? 0.7 : 1 }} disabled={!agreed}>
              {loading ? 'Creating account...' : <><span>Create Account</span><ArrowRight size={16} /></>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#64748b' }}>
            Already have an account?{' '}
            <span style={{ color: '#10b981', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('login')}>Sign in</span>
          </p>
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: '#475569', cursor: 'pointer' }} onClick={() => navigate('landing')}>
            ← Back to home
          </p>
        </div>
      </div>
    </div>
  )
}
