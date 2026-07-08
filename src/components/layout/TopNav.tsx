import { useState } from 'react'
import { Search, Bell, Cloud, Sun, Moon, ChevronDown, LogOut } from 'lucide-react'
import type { Page } from '../../App'

interface TopNavProps {
  navigate: (p: Page) => void
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}

export default function TopNav({ navigate, darkMode, setDarkMode }: TopNavProps) {
  const [showProfile, setShowProfile] = useState(false)
  const [notifCount] = useState(3)

  return (
    <header style={{
      height: 64,
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      background: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(20px)',
      position: 'sticky',
      top: 0,
      zIndex: 20,
    }}>
      {/* Search */}
      <div style={{ flex: 1, maxWidth: 360, position: 'relative' }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
        <input placeholder="Search anything..." style={{ paddingLeft: 36, height: 38, fontSize: 14 }} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
        {/* Weather widget */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', borderRadius: 10,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          fontSize: 13, color: '#94a3b8',
        }}>
          <Sun size={14} color="#f59e0b" />
          <span>28°C</span>
          <Cloud size={14} color="#94a3b8" />
          <span>Partly Cloudy</span>
        </div>

        {/* Notifications */}
        <button style={{ position: 'relative', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, width: 38, height: 38, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bell size={16} color="#94a3b8" />
          {notifCount > 0 && (
            <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: '50%', background: '#10b981', border: '2px solid #080d12' }} />
          )}
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, width: 38, height: 38, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {darkMode ? <Sun size={16} color="#f59e0b" /> : <Moon size={16} color="#94a3b8" />}
        </button>

        {/* Profile */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowProfile(!showProfile)}
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '6px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white' }}>
              RS
            </div>
            <div style={{ fontSize: 13 }}>
              <div style={{ fontWeight: 600, color: '#f1f5f9', lineHeight: 1.2 }}>Ravi Sharma</div>
              <div style={{ color: '#64748b', fontSize: 11 }}>Pro Plan</div>
            </div>
            <ChevronDown size={14} color="#64748b" />
          </div>
          {showProfile && (
            <div style={{
              position: 'absolute', top: '100%', right: 0, marginTop: 8,
              background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14,
              padding: 8, minWidth: 180, zIndex: 50,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}>
              {['My Profile', 'Billing', 'API Keys'].map(item => (
                <div key={item} style={{ padding: '9px 12px', borderRadius: 8, fontSize: 14, color: '#94a3b8', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >{item}</div>
              ))}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', margin: '8px 0' }} />
              <div
                onClick={() => navigate('landing')}
                style={{ padding: '9px 12px', borderRadius: 8, fontSize: 14, color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <LogOut size={14} /> Sign Out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
