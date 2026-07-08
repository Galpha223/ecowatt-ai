import { useState } from 'react'
import { User, Bell, Shield, Zap, CheckCircle2 } from 'lucide-react'

export default function SettingsPage() {
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifSMS, setNotifSMS] = useState(false)
  const [notifPeak, setNotifPeak] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  const Toggle = ({ on, setOn }: { on: boolean; setOn: (v: boolean) => void }) => (
    <div onClick={() => setOn(!on)} style={{ width: 44, height: 24, borderRadius: 12, background: on ? '#10b981' : 'rgba(255,255,255,0.12)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: on ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Settings</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Manage your account and preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Profile */}
        <div className="kpi-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <User size={16} color="#3b82f6" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Profile</h3>
          </div>
          {[['Full Name', 'Ravi Sharma'], ['Email', 'ravi@example.com'], ['Phone', '+91 98765 43210'], ['City', 'Bengaluru']].map(([label, val]) => (
            <div key={label as string} style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>{label}</label>
              <input defaultValue={val as string} />
            </div>
          ))}
          <button className="btn-primary" onClick={handleSave} style={{ marginTop: 6, padding: '10px 24px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
            {saved ? <><CheckCircle2 size={14} /> Saved!</> : 'Save Changes'}
          </button>
        </div>

        {/* Notifications */}
        <div className="kpi-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Bell size={16} color="#f59e0b" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Notifications</h3>
          </div>
          {[
            { label: 'Email Alerts', desc: 'Monthly report and forecast alerts', on: notifEmail, set: setNotifEmail },
            { label: 'SMS Alerts', desc: 'Critical consumption spike alerts', on: notifSMS, set: setNotifSMS },
            { label: 'Peak Hour Alerts', desc: 'Notify when ToD tariff kicks in', on: notifPeak, set: setNotifPeak },
          ].map(({ label, desc, on, set }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{desc}</div>
              </div>
              <Toggle on={on} setOn={set} />
            </div>
          ))}
        </div>

        {/* Energy settings */}
        <div className="kpi-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Zap size={16} color="#10b981" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Energy Configuration</h3>
          </div>
          {[['DISCOM', 'BESCOM'], ['Tariff Slab', 'Slab 3 (₹8.00/kWh)'], ['Sanctioned Load', '5 kW'], ['Meter Number', 'BLR-2024-0048291']].map(([label, val]) => (
            <div key={label as string} style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>{label}</label>
              <input defaultValue={val as string} />
            </div>
          ))}
        </div>

        {/* Security */}
        <div className="kpi-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Shield size={16} color="#a78bfa" />
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Security</h3>
          </div>
          {[{ label: 'Current Password', type: 'password' }, { label: 'New Password', type: 'password' }, { label: 'Confirm New Password', type: 'password' }].map(({ label, type }) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>{label}</label>
              <input type={type} placeholder="••••••••" />
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', marginTop: 4 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>Two-Factor Auth</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>Secure your account with TOTP</div>
            </div>
            <button className="btn-secondary" style={{ padding: '6px 16px', fontSize: 13 }}>Enable</button>
          </div>
          <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: 14, marginTop: 8 }}>Update Password</button>
        </div>
      </div>
    </div>
  )
}
