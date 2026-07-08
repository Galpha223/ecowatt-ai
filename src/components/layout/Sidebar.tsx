import {
  LayoutDashboard, TrendingUp, Sun, BarChart3, Lightbulb,
  Leaf, FileText, Shield, Settings, Zap, ChevronLeft, ChevronRight
} from 'lucide-react'
import type { Page } from '../../App'

interface SidebarProps {
  page: Page
  navigate: (p: Page) => void
  collapsed: boolean
  setCollapsed: (v: boolean) => void
}

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'forecast', label: 'Forecast', icon: TrendingUp },
  { id: 'solar', label: 'Solar Calculator', icon: Sun },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
  { id: 'carbon', label: 'Carbon Impact', icon: Leaf },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'admin', label: 'Admin', icon: Shield },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const

export default function Sidebar({ page, navigate, collapsed, setCollapsed }: SidebarProps) {
  return (
    <aside
      style={{
        width: collapsed ? 64 : 240,
        transition: 'width 0.25s ease',
        background: 'rgba(255,255,255,0.03)',
        borderRight: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
          background: 'linear-gradient(135deg, #10b981, #059669)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Zap size={18} color="white" fill="white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.2 }}>EcoWatt</div>
            <div style={{ fontSize: 11, color: '#10b981', fontWeight: 600, letterSpacing: '0.05em' }}>AI ENERGY</div>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {items.map(({ id, label, icon: Icon }) => (
          <div
            key={id}
            className={`sidebar-item${page === id ? ' active' : ''}`}
            onClick={() => navigate(id as Page)}
            title={collapsed ? label : undefined}
            style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
          >
            <Icon size={18} style={{ flexShrink: 0 }} />
            {!collapsed && <span>{label}</span>}
          </div>
        ))}
      </nav>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          margin: '12px 8px',
          padding: '10px',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 12,
          background: 'rgba(255,255,255,0.04)',
          color: '#64748b',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          transition: 'all 0.15s',
        }}
      >
        {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span style={{ fontSize: 13, fontWeight: 500 }}>Collapse</span></>}
      </button>
    </aside>
  )
}
