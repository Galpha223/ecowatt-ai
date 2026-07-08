import { Leaf, Trees, Zap, Globe, Wind, Droplets } from 'lucide-react'
import { RadialBarChart, RadialBar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

const co2Data = [
  { month: 'Jan', emitted: 182, avoided: 64 }, { month: 'Feb', emitted: 163, avoided: 64 },
  { month: 'Mar', emitted: 149, avoided: 68 }, { month: 'Apr', emitted: 202, avoided: 72 },
  { month: 'May', emitted: 245, avoided: 84 }, { month: 'Jun', emitted: 278, avoided: 92 },
  { month: 'Jul', emitted: 298, avoided: 96 }, { month: 'Aug', emitted: 259, avoided: 88 },
  { month: 'Sep', emitted: 221, avoided: 80 }, { month: 'Oct', emitted: 187, avoided: 72 },
  { month: 'Nov', emitted: 168, avoided: 68 }, { month: 'Dec', emitted: 192, avoided: 64 },
]

const totalEmitted = co2Data.reduce((s, d) => s + d.emitted, 0)
const totalAvoided = co2Data.reduce((s, d) => s + d.avoided, 0)
const treesEquiv = Math.round(totalAvoided / 21.7)
const sustainScore = Math.round((totalAvoided / (totalEmitted + totalAvoided)) * 100 + 18)

const radialData = [
  { name: 'Score', value: sustainScore, fill: '#10b981' },
  { name: 'Target', value: 100, fill: 'rgba(255,255,255,0.05)' },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: 13 }}>
      <div style={{ color: '#94a3b8', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value} kg CO₂</div>)}
    </div>
  )
}

export default function CarbonImpact() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Carbon Impact</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Track your environmental footprint and solar offset</p>
      </div>

      {/* Hero metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Annual CO₂ Emitted', value: `${totalEmitted} kg`, sub: 'Grid electricity consumption', icon: Zap, color: '#ef4444' },
          { label: 'CO₂ Avoided via Solar', value: `${totalAvoided} kg`, sub: 'Clean solar generation', icon: Leaf, color: '#10b981' },
          { label: 'Trees Equivalent', value: `${treesEquiv} Trees`, sub: 'Planted annually', icon: Trees, color: '#34d399' },
          { label: 'Sustainability Score', value: `${sustainScore}/100`, sub: 'EcoWatt Green Index', icon: Globe, color: '#3b82f6' },
        ].map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="kpi-card">
            <div style={{ width: 40, height: 40, borderRadius: 11, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <Icon size={18} color={color} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: 11, color: '#475569' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Radial gauge */}
        <div className="kpi-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, alignSelf: 'flex-start' }}>Sustainability Score</h3>
          <p style={{ fontSize: 12, color: '#64748b', marginBottom: 8, alignSelf: 'flex-start' }}>EcoWatt Green Index · Your property</p>
          <div style={{ position: 'relative', width: 220, height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="90%" data={radialData} startAngle={220} endAngle={-40}>
                <RadialBar dataKey="value" cornerRadius={8} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 40, fontWeight: 900, color: '#10b981' }}>{sustainScore}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>/ 100</div>
              <div style={{ fontSize: 11, color: '#34d399', fontWeight: 600, marginTop: 2 }}>GOOD</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
            {[['🌱', 'Green Home', '#10b981'], ['⚡', 'Solar Ready', '#f59e0b'], ['🌊', 'Net Positive', '#3b82f6']].map(([icon, label, color]) => (
              <div key={label as string} style={{ textAlign: 'center', fontSize: 12 }}>
                <div style={{ fontSize: 18, marginBottom: 2 }}>{icon}</div>
                <div style={{ color: color as string, fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Earth illustration + impact facts */}
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Environmental Impact Equivalents</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { icon: Trees, color: '#10b981', label: `${treesEquiv} trees`, desc: 'mature trees absorbing CO₂ for a year' },
              { icon: Wind, color: '#3b82f6', label: `${Math.round(totalAvoided / 1000 * 2.3)} km`, desc: 'of driving a petrol car avoided' },
              { icon: Droplets, color: '#60a5fa', label: `${Math.round(totalAvoided * 1.2)} liters`, desc: 'of water conserved vs thermal power' },
              { icon: Leaf, color: '#34d399', label: `${Math.round(totalAvoided / 50)} months`, desc: 'of average Indian household grid use offset' },
            ].map(({ icon: Icon, color, label, desc }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} color={color} />
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color }}>{label}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CO2 chart */}
      <div className="kpi-card">
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Monthly CO₂ Emissions vs Solar Offset</h3>
        <p style={{ fontSize: 12, color: '#64748b', marginBottom: 20 }}>kg CO₂ per month · Grid emissions factor: 0.82 kgCO₂/kWh (CERC)</p>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={co2Data}>
            <defs>
              <linearGradient id="emitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="avoidGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="emitted" stroke="#ef4444" strokeWidth={2} fill="url(#emitGrad)" name="Emitted" />
            <Area type="monotone" dataKey="avoided" stroke="#10b981" strokeWidth={2} fill="url(#avoidGrad)" name="Avoided" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
