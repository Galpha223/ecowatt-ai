import { useState } from 'react'
import { Users, Database, Cpu, Shield, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react'

const users = [
  { name: 'Ravi Sharma', email: 'ravi@example.com', plan: 'Pro', usage: '486 kWh', joined: 'Mar 2024', status: 'Active' },
  { name: 'Priya Nair', email: 'priya@example.com', plan: 'Starter', usage: '312 kWh', joined: 'Jan 2024', status: 'Active' },
  { name: 'Arjun Mehta', email: 'arjun@corp.com', plan: 'Enterprise', usage: '8,420 kWh', joined: 'Oct 2023', status: 'Active' },
  { name: 'Deepa Krishnan', email: 'deepa@company.in', plan: 'Pro', usage: '641 kWh', joined: 'Feb 2024', status: 'Inactive' },
]

const models = [
  { name: 'Prophet v2.1', accuracy: '96.4%', lastTrained: '2024-07-01', status: 'Active', predictions: '48,200' },
  { name: 'ARIMA (6,1,2)', accuracy: '94.1%', lastTrained: '2024-06-15', status: 'Active', predictions: '31,500' },
  { name: 'LSTM-64', accuracy: '97.2%', lastTrained: '2024-07-05', status: 'Training', predictions: '12,800' },
]

const statusColor: Record<string, string> = { Active: '#10b981', Inactive: '#ef4444', Training: '#f59e0b' }
const planColor: Record<string, string> = { Pro: '#3b82f6', Starter: '#64748b', Enterprise: '#a78bfa' }

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = ['Users', 'ML Models', 'Tariff Config', 'System']

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Admin Panel</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Platform management and monitoring</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Users', value: '52,140', icon: Users, color: '#3b82f6' },
          { label: 'Datasets Uploaded', value: '1.8M', icon: Database, color: '#10b981' },
          { label: 'Predictions/Day', value: '94,200', icon: Cpu, color: '#a78bfa' },
          { label: 'Uptime', value: '99.94%', icon: Shield, color: '#34d399' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="kpi-card">
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Icon size={17} color={color} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 2 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, padding: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', marginBottom: 20, width: 'fit-content' }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} style={{ padding: '8px 18px', borderRadius: 10, fontSize: 14, fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.15s', background: activeTab === i ? 'rgba(16,185,129,0.15)' : 'transparent', color: activeTab === i ? '#10b981' : '#64748b' }}>{t}</button>
        ))}
      </div>

      {activeTab === 0 && (
        <div className="kpi-card">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['User', 'Plan', 'Monthly Usage', 'Joined', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.email} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '14px', fontSize: 14 }}>
                    <div style={{ fontWeight: 600 }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{u.email}</div>
                  </td>
                  <td style={{ padding: '14px' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 6, background: `${planColor[u.plan]}18`, color: planColor[u.plan] }}>{u.plan}</span>
                  </td>
                  <td style={{ padding: '14px', fontSize: 14 }}>{u.usage}</td>
                  <td style={{ padding: '14px', fontSize: 13, color: '#64748b' }}>{u.joined}</td>
                  <td style={{ padding: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: statusColor[u.status] }}>
                      {u.status === 'Active' ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}{u.status}
                    </div>
                  </td>
                  <td style={{ padding: '14px' }}>
                    <button className="btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }}>Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 1 && (
        <div className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>ML Model Status</h3>
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Cpu size={13} /> Train New Model
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {models.map(m => (
              <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <TrendingUp size={18} color="#10b981" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>Last trained: {m.lastTrained} · {m.predictions} predictions</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#10b981' }}>{m.accuracy}</div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 8, background: `${statusColor[m.status]}18`, color: statusColor[m.status] }}>{m.status}</span>
                <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>Retrain</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 2 && (
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Electricity Tariff Configuration</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[['BESCOM (Bengaluru)', '₹6.40–₹9.00/kWh'], ['MSEDCL (Mumbai)', '₹5.22–₹8.80/kWh'], ['TPDDL (Delhi)', '₹7.30–₹9.20/kWh'], ['TANGEDCO (Chennai)', '₹5.50–₹8.60/kWh']].map(([discom, tariff]) => (
              <div key={discom as string} style={{ padding: '16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{discom}</div>
                  <div style={{ fontSize: 13, color: '#10b981', fontWeight: 600 }}>{tariff}</div>
                </div>
                <button className="btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }}>Edit</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 3 && (
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>System Health</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { service: 'Forecast API', status: 'Operational', latency: '42ms', uptime: '99.98%', color: '#10b981' },
              { service: 'ML Training Pipeline', status: 'Running', latency: '—', uptime: '99.90%', color: '#f59e0b' },
              { service: 'Database Cluster', status: 'Operational', latency: '8ms', uptime: '99.99%', color: '#10b981' },
              { service: 'PDF Report Generator', status: 'Operational', latency: '1.2s', uptime: '99.85%', color: '#10b981' },
            ].map(({ service, status, latency, uptime, color }) => (
              <div key={service} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}`, flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{service}</div>
                <div style={{ fontSize: 13, color, fontWeight: 600 }}>{status}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>Latency: {latency}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>Uptime: {uptime}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
