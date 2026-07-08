import { useState } from 'react'
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const yearlyData = [
  { year: '2020', units: 4320, bill: 34560, savings: 0 },
  { year: '2021', units: 4580, bill: 36640, savings: 0 },
  { year: '2022', units: 4920, bill: 39360, savings: 8400 },
  { year: '2023', units: 5280, bill: 42240, savings: 18200 },
  { year: '2024', units: 4860, bill: 38880, savings: 31680 },
]

const monthlyComparison = [
  { month: 'Jan', y2023: 400, y2024: 380 }, { month: 'Feb', y2023: 360, y2024: 340 },
  { month: 'Mar', y2023: 330, y2024: 310 }, { month: 'Apr', y2023: 440, y2024: 420 },
  { month: 'May', y2023: 530, y2024: 510 }, { month: 'Jun', y2023: 600, y2024: 580 },
  { month: 'Jul', y2023: 640, y2024: 620 }, { month: 'Aug', y2023: 560, y2024: 540 },
  { month: 'Sep', y2023: 480, y2024: 460 }, { month: 'Oct', y2023: 410, y2024: 390 },
  { month: 'Nov', y2023: 370, y2024: 350 }, { month: 'Dec', y2023: 420, y2024: 400 },
]

const seasonalData = [
  { season: 'Summer (Mar–Jun)', avg: 460, peak: 640, low: 310 },
  { season: 'Monsoon (Jul–Sep)', avg: 540, peak: 620, low: 460 },
  { season: 'Post-Monsoon', avg: 400, peak: 460, low: 350 },
  { season: 'Winter (Dec–Feb)', avg: 370, peak: 420, low: 310 },
]

const heatmapData = Array.from({ length: 12 }, (_, m) =>
  Array.from({ length: 7 }, (_, d) => ({
    month: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m],
    day: ['Mo','Tu','We','Th','Fr','Sa','Su'][d],
    value: Math.round(15 + Math.random() * 20 + (m >= 4 && m <= 7 ? 12 : 0)),
  }))
).flat()

const heatColor = (v: number) => {
  if (v < 20) return '#10b981'
  if (v < 28) return '#f59e0b'
  if (v < 32) return '#f97316'
  return '#ef4444'
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: 13 }}>
      <div style={{ color: '#94a3b8', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</div>)}
    </div>
  )
}

const tabs = ['Yearly Trends', 'Monthly Comparison', 'Seasonal', 'Heatmap']

export default function Analytics() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Analytics & Trends</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Deep-dive into your energy consumption patterns</p>
      </div>

      {/* Tab bar */}
      <div style={{ display: 'flex', gap: 6, padding: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', marginBottom: 24, width: 'fit-content' }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} style={{ padding: '8px 18px', borderRadius: 10, fontSize: 14, fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.15s', background: activeTab === i ? 'rgba(16,185,129,0.15)' : 'transparent', color: activeTab === i ? '#10b981' : '#64748b' }}>{t}</button>
        ))}
      </div>

      {activeTab === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="kpi-card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>5-Year Consumption & Bill History</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} />
                <Bar dataKey="units" fill="#3b82f6" radius={[6,6,0,0]} name="Units (kWh)" />
                <Bar dataKey="savings" fill="#10b981" radius={[6,6,0,0]} name="Solar Savings (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="kpi-card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Annual Bill vs Solar Savings</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={yearlyData}>
                <defs>
                  <linearGradient id="billGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} />
                <Area type="monotone" dataKey="bill" stroke="#ef4444" strokeWidth={2} fill="url(#billGrad)" name="Annual Bill (₹)" />
                <Area type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={2} fill="url(#savGrad)" name="Solar Savings (₹)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 1 && (
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Monthly Consumption: 2023 vs 2024</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={monthlyComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} />
              <Bar dataKey="y2023" fill="#475569" radius={[4,4,0,0]} name="2023 (kWh)" />
              <Bar dataKey="y2024" fill="#10b981" radius={[4,4,0,0]} name="2024 (kWh)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 2 && (
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Seasonal Energy Analysis</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={seasonalData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="season" tick={{ fontSize: 11 }} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} />
              <Bar dataKey="low" fill="#10b981" radius={[0,0,0,0]} name="Min kWh" stackId="a" />
              <Bar dataKey="avg" fill="#3b82f6" radius={[0,0,0,0]} name="Avg kWh" stackId="b" />
              <Bar dataKey="peak" fill="#f59e0b" radius={[0,4,4,0]} name="Peak kWh" stackId="c" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 3 && (
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Monthly Consumption Heatmap</h3>
          <p style={{ fontSize: 12, color: '#64748b', marginBottom: 20 }}>Daily average kWh by month and weekday</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 3 }}>
            {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => (
              <div key={m} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: '#475569', marginBottom: 4 }}>{m}</div>
                {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => {
                  const cell = heatmapData.find(h => h.month === m && h.day === d)
                  return (
                    <div key={d} style={{ width: '100%', aspectRatio: '1', borderRadius: 3, background: heatColor(cell?.value ?? 20), marginBottom: 2, opacity: 0.85 }} title={`${m} ${d}: ${cell?.value} kWh`} />
                  )
                })}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, fontSize: 12, color: '#64748b' }}>
            <span>Low</span>
            {['#10b981','#f59e0b','#f97316','#ef4444'].map(c => <div key={c} style={{ width: 16, height: 16, borderRadius: 3, background: c }} />)}
            <span>High</span>
          </div>
        </div>
      )}
    </div>
  )
}
