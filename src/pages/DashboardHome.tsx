import {
  Zap, TrendingDown, Sun, Leaf, Activity, Target, Clock, ArrowUp, ArrowDown
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

const consumptionData = [
  { month: 'Jan', units: 380, bill: 3040, forecast: 390 },
  { month: 'Feb', units: 340, bill: 2720, forecast: 350 },
  { month: 'Mar', units: 310, bill: 2480, forecast: 320 },
  { month: 'Apr', units: 420, bill: 3360, forecast: 430 },
  { month: 'May', units: 510, bill: 4080, forecast: 520 },
  { month: 'Jun', units: 580, bill: 4640, forecast: 590 },
  { month: 'Jul', units: 620, bill: 4960, forecast: 610 },
  { month: 'Aug', units: 540, bill: 4320, forecast: 550 },
  { month: 'Sep', units: 460, bill: 3680, forecast: 470 },
  { month: 'Oct', units: 390, bill: 3120, forecast: 400 },
  { month: 'Nov', units: 350, bill: 2800, forecast: 360 },
  { month: 'Dec', units: 400, bill: 3200, forecast: 410 },
]

const pieData = [
  { name: 'AC & HVAC', value: 38, color: '#3b82f6' },
  { name: 'Water Heater', value: 18, color: '#f59e0b' },
  { name: 'Lighting', value: 14, color: '#10b981' },
  { name: 'Refrigerator', value: 12, color: '#a78bfa' },
  { name: 'Other', value: 18, color: '#64748b' },
]

const weeklyData = [
  { day: 'Mon', kwh: 18.4 }, { day: 'Tue', kwh: 22.1 }, { day: 'Wed', kwh: 19.8 },
  { day: 'Thu', kwh: 24.3 }, { day: 'Fri', kwh: 21.6 }, { day: 'Sat', kwh: 28.2 }, { day: 'Sun', kwh: 25.7 },
]

const kpis = [
  { label: 'Current Month Usage', value: '486 kWh', change: '-8.4%', up: false, icon: Zap, color: '#3b82f6', sub: 'vs last month' },
  { label: 'Monthly Bill', value: '₹3,888', change: '-8.4%', up: false, icon: TrendingDown, color: '#10b981', sub: 'BESCOM Tariff Slab 3' },
  { label: 'Predicted Next Month', value: '512 kWh', change: '+5.3%', up: true, icon: Activity, color: '#f59e0b', sub: 'LSTM Model · 96.4% accuracy' },
  { label: 'Solar Savings', value: '₹2,640', change: '+12.1%', up: true, icon: Sun, color: '#f59e0b', sub: '8.4 kWh/day generated' },
  { label: 'Carbon Reduction', value: '186 kg', change: '+9.2%', up: true, icon: Leaf, color: '#34d399', sub: 'CO₂ avoided this month' },
  { label: 'Forecast Accuracy', value: '96.4%', change: '+0.8%', up: true, icon: Target, color: '#a78bfa', sub: 'Avg across all models' },
  { label: 'Solar Payback', value: '4.2 yrs', change: '-0.3 yrs', up: true, icon: Clock, color: '#fb923c', sub: 'Based on ₹499/panel cost' },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: 13 }}>
      <div style={{ color: '#94a3b8', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name || p.dataKey}: {p.value}{p.dataKey === 'bill' ? '' : ''}</div>
      ))}
    </div>
  )
}

export default function DashboardHome() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Good morning, Ravi 👋</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Your energy overview for July 2024 · Bengaluru, BESCOM zone</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {kpis.slice(0, 4).map(({ label, value, change, up, icon: Icon, color, sub }) => (
          <div key={label} className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={18} color={color} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600, color: up ? '#10b981' : '#ef4444', background: up ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', padding: '3px 8px', borderRadius: 6 }}>
                {up ? <ArrowUp size={11} /> : <ArrowDown size={11} />}{change}
              </div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 2 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 11, color: '#475569' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
        {kpis.slice(4).map(({ label, value, change, up, icon: Icon, color, sub }) => (
          <div key={label} className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={17} color={color} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: up ? '#10b981' : '#ef4444', background: up ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', padding: '2px 7px', borderRadius: 6 }}>
                {up ? <ArrowUp size={10} /> : <ArrowDown size={10} />}{change}
              </div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 11, color: '#475569' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Annual consumption chart */}
        <div className="kpi-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>Annual Consumption & Bill</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Actual vs AI Forecast · 2024</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['kWh', 'Bill (₹)'].map(tab => (
                <button key={tab} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: tab === 'kWh' ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)', color: tab === 'kWh' ? '#10b981' : '#64748b', border: tab === 'kWh' ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>{tab}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={consumptionData}>
              <defs>
                <linearGradient id="green" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="units" stroke="#10b981" strokeWidth={2} fill="url(#green)" name="Actual kWh" />
              <Area type="monotone" dataKey="forecast" stroke="#3b82f6" strokeWidth={2} strokeDasharray="4 4" fill="url(#blue)" name="Forecast kWh" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Appliance breakdown pie */}
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Appliance Breakdown</h3>
          <p style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>By consumption share</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {pieData.map(({ name, value, color }) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0 }} />
                <span style={{ color: '#94a3b8', flex: 1 }}>{name}</span>
                <span style={{ color: '#f1f5f9', fontWeight: 600 }}>{value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly bar chart */}
      <div className="kpi-card">
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>This Week's Daily Usage</h3>
          <p style={{ fontSize: 12, color: '#64748b' }}>kWh consumed per day</p>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={weeklyData} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="kwh" fill="#10b981" radius={[6, 6, 0, 0]} name="kWh" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
