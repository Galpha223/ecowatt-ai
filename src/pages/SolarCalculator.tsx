import { useState } from 'react'
import { Sun, Zap, DollarSign, TrendingUp, Leaf, Clock } from 'lucide-react'
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts'

const cities = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Ahmedabad', 'Kolkata', 'Jaipur', 'Kochi']
const peakSunHours: Record<string, number> = { Bengaluru: 5.5, Mumbai: 5.2, Delhi: 5.8, Chennai: 5.7, Hyderabad: 5.6, Pune: 5.4, Ahmedabad: 6.1, Kolkata: 4.8, Jaipur: 6.3, Kochi: 5.0 }

function calcSolar(inputs: typeof defaultInputs) {
  const psh = peakSunHours[inputs.city] || 5.5
  const capacity = Math.ceil((inputs.monthlyBill / inputs.tariff) / (psh * 30) * 1.2 * 10) / 10
  const annualGen = capacity * psh * 365 * (inputs.efficiency / 100) * 0.8
  const installCost = capacity * inputs.costPerKw
  const subsidy = installCost * (inputs.subsidy / 100)
  const netCost = installCost - subsidy
  const annualSavings = annualGen * inputs.tariff
  const monthlySavings = annualSavings / 12
  const maintenance = inputs.maintenance * capacity
  const netAnnualSavings = annualSavings - maintenance
  const payback = netCost / netAnnualSavings
  const lifetime = 25
  const totalSavings = netAnnualSavings * lifetime - netCost
  const roi = (totalSavings / netCost) * 100
  return { capacity, annualGen: Math.round(annualGen), installCost: Math.round(installCost), subsidy: Math.round(subsidy), netCost: Math.round(netCost), monthlySavings: Math.round(monthlySavings), annualSavings: Math.round(annualSavings), payback: Math.round(payback * 10) / 10, totalSavings: Math.round(totalSavings), roi: Math.round(roi) }
}

const defaultInputs = { roofArea: 500, monthlyBill: 4000, city: 'Bengaluru', tariff: 8, efficiency: 20, costPerKw: 55000, subsidy: 30, maintenance: 1500, battery: false }

const fmt = (n: number) => n >= 100000 ? `₹${(n/100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`

export default function SolarCalculator() {
  const [inputs, setInputs] = useState(defaultInputs)
  const set = (k: keyof typeof defaultInputs, v: any) => setInputs(p => ({ ...p, [k]: v }))
  const r = calcSolar(inputs)

  const projectionData = Array.from({ length: 25 }, (_, i) => {
    const yr = i + 1
    return {
      year: `Y${yr}`, savings: Math.round(r.annualSavings * yr - inputs.maintenance * inputs.costPerKw / 55000 * yr - r.netCost),
      cumulative: Math.round(r.annualSavings * yr),
    }
  })

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Rooftop Solar ROI Calculator</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Enter your details to get a personalized solar investment analysis</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="kpi-card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Sun size={16} color="#f59e0b" />Property Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Roof Area (sq ft)</label>
                <input type="number" value={inputs.roofArea} onChange={e => set('roofArea', +e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Monthly Bill (₹)</label>
                <input type="number" value={inputs.monthlyBill} onChange={e => set('monthlyBill', +e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>City</label>
                <select value={inputs.city} onChange={e => set('city', e.target.value)}>
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Electricity Tariff (₹/kWh)</label>
                <input type="number" step="0.5" value={inputs.tariff} onChange={e => set('tariff', +e.target.value)} />
              </div>
            </div>
          </div>
          <div className="kpi-card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Zap size={16} color="#3b82f6" />Installation Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Panel Efficiency (%)</label>
                <input type="number" value={inputs.efficiency} onChange={e => set('efficiency', +e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Cost per kW (₹)</label>
                <input type="number" value={inputs.costPerKw} onChange={e => set('costPerKw', +e.target.value)} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Subsidy (%)</label>
                <div style={{ position: 'relative' }}>
                  <input type="range" min="0" max="70" value={inputs.subsidy} onChange={e => set('subsidy', +e.target.value)} style={{ padding: 0, border: 'none', background: 'transparent', height: 20 }} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#10b981', marginTop: 2 }}>{inputs.subsidy}% → {fmt(r.subsidy)} off</div>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>Annual Maintenance (₹/kW)</label>
                <input type="number" value={inputs.maintenance} onChange={e => set('maintenance', +e.target.value)} />
              </div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, cursor: 'pointer', fontSize: 14, color: '#94a3b8' }}>
              <input type="checkbox" checked={inputs.battery} onChange={e => set('battery', e.target.checked)} style={{ width: 'auto' }} />
              Add battery storage (+₹80,000 est.)
            </label>
          </div>
        </div>

        {/* Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Recommended capacity + hero number */}
          <div style={{ borderRadius: 20, padding: 28, background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(16,185,129,0.1))', border: '1px solid rgba(245,158,11,0.25)' }}>
            <div style={{ fontSize: 13, color: '#f59e0b', fontWeight: 600, marginBottom: 8 }}>RECOMMENDED SOLAR CAPACITY</div>
            <div style={{ fontSize: 52, fontWeight: 900, color: '#f59e0b', letterSpacing: '-0.03em', lineHeight: 1 }}>{r.capacity} <span style={{ fontSize: 24, fontWeight: 600 }}>kW</span></div>
            <div style={{ fontSize: 14, color: '#94a3b8', marginTop: 8 }}>Based on your {inputs.monthlyBill.toLocaleString('en-IN')} ₹/month bill in {inputs.city}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Annual Generation', value: `${r.annualGen.toLocaleString()} kWh`, icon: Sun, color: '#f59e0b' },
              { label: 'Monthly Savings', value: fmt(r.monthlySavings), icon: DollarSign, color: '#10b981' },
              { label: 'Annual Savings', value: fmt(r.annualSavings), icon: TrendingUp, color: '#3b82f6' },
              { label: 'Payback Period', value: `${r.payback} years`, icon: Clock, color: '#a78bfa' },
              { label: 'Net Install Cost', value: fmt(r.netCost), icon: Zap, color: '#fb923c' },
              { label: '25-Year Profit', value: fmt(r.totalSavings), icon: Leaf, color: '#34d399' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="kpi-card" style={{ padding: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                  <Icon size={15} color={color} />
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 2 }}>{value}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="kpi-card">
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>Cost Breakdown</div>
            {[
              { label: 'Gross Installation', value: fmt(r.installCost), color: '#94a3b8' },
              { label: 'PM Surya Ghar Subsidy', value: `-${fmt(r.subsidy)}`, color: '#10b981' },
              { label: 'Net Investment', value: fmt(r.netCost), color: '#f1f5f9', bold: true },
              { label: 'Total ROI (25 years)', value: `${r.roi}%`, color: '#f59e0b', bold: true },
            ].map(({ label, value, color, bold }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 14 }}>
                <span style={{ color: '#64748b' }}>{label}</span>
                <span style={{ color, fontWeight: bold ? 700 : 500 }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 25-year projection chart */}
      <div className="kpi-card" style={{ marginTop: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>25-Year Financial Projection</h3>
          <p style={{ fontSize: 12, color: '#64748b' }}>Net profit and cumulative savings over system lifetime</p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={projectionData}>
            <defs>
              <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} interval={3} />
            <YAxis tickFormatter={v => v >= 100000 ? `₹${(v/100000).toFixed(1)}L` : `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip content={({ active, payload, label }: any) => {
              if (!active || !payload?.length) return null
              return <div style={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: 13 }}>
                <div style={{ color: '#94a3b8', marginBottom: 6 }}>{label}</div>
                {payload.map((p: any) => <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {fmt(p.value)}</div>)}
              </div>
            }} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} />
            <Line type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={2.5} dot={false} name="Net Profit" />
            <Line type="monotone" dataKey="cumulative" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 3" dot={false} name="Cumulative Savings" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
