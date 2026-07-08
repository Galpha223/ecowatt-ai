import { Lightbulb, Zap, Sun, Thermometer, Home, Star, TrendingUp, CheckCircle2, Clock } from 'lucide-react'

const recs = [
  {
    icon: Sun,
    color: '#f59e0b',
    title: 'Install 8kW Rooftop Solar',
    category: 'Solar',
    priority: 'High',
    savings: '₹31,680/yr',
    co2: '972 kg CO₂/yr',
    cost: '₹3.85L (after subsidy)',
    payback: '4.2 years',
    impact: 95,
    desc: 'Based on your roof area (500 sq ft) and 6.8 peak sun hours/day in Bengaluru, an 8kW system will offset 82% of your grid consumption.',
    steps: ['Get 3 vendor quotes via MNRE portal', 'Apply PM Surya Ghar subsidy online', 'Install net meter with BESCOM', 'Commission & monitor via EcoWatt AI'],
  },
  {
    icon: Thermometer,
    color: '#3b82f6',
    title: 'Upgrade to 5-Star Inverter AC',
    category: 'Appliance',
    priority: 'High',
    savings: '₹8,400/yr',
    co2: '340 kg CO₂/yr',
    cost: '₹38,000 (payback in 4.5 yrs)',
    payback: '4.5 years',
    impact: 72,
    desc: 'Your current 2-star AC consumes 38% more electricity than a 5-star inverter model. AC accounts for 38% of your total consumption.',
    steps: ['Choose 5-star BEE-rated inverter AC', 'Look for exchange offer (₹5k–8k off)', 'Recycle old unit via CPCB channel'],
  },
  {
    icon: Lightbulb,
    color: '#34d399',
    title: 'Switch All Lights to LED',
    category: 'Lighting',
    priority: 'Medium',
    savings: '₹3,200/yr',
    co2: '128 kg CO₂/yr',
    cost: '₹4,200 (payback in 16 months)',
    payback: '1.3 years',
    impact: 65,
    desc: '11 incandescent/CFL bulbs identified on your floor plan. Replacing with 9W LEDs will save 14% of your lighting load.',
    steps: ['Replace with 9W Philips/Syska LED', 'Install motion sensors in corridors', 'Use smart plugs for always-on devices'],
  },
  {
    icon: Clock,
    color: '#a78bfa',
    title: 'Shift Peak-Hour Loads',
    category: 'Behavior',
    priority: 'Medium',
    savings: '₹4,800/yr',
    co2: '192 kg CO₂/yr',
    cost: '₹0 (behavior change)',
    payback: 'Immediate',
    impact: 58,
    desc: 'BESCOM ToD tariff charges ₹2.08 extra/kWh during 6–10 PM. Shifting washing machine, dishwasher and EV charging to 11 PM saves ₹400/month.',
    steps: ['Enable EV scheduled charging (11 PM)', 'Run dishwasher on timer after 10 PM', 'Washing machine: use delay-start feature'],
  },
  {
    icon: Home,
    color: '#fb923c',
    title: 'Improve Roof Insulation',
    category: 'Infrastructure',
    priority: 'Low',
    savings: '₹6,000/yr',
    co2: '242 kg CO₂/yr',
    cost: '₹22,000 (payback in 3.6 yrs)',
    payback: '3.6 years',
    impact: 51,
    desc: 'Poor thermal insulation adds 15–20% to AC load in summer. XPS foam insulation on the roof slab reduces indoor temp by 3–5°C.',
    steps: ['Get thermal audit done (₹2,000)', 'Apply reflective coating + XPS foam', 'Estimated summer savings: ₹700/month'],
  },
  {
    icon: Zap,
    color: '#60a5fa',
    title: 'Add Smart Energy Monitor',
    category: 'Technology',
    priority: 'Low',
    savings: '₹2,400/yr',
    co2: '96 kg CO₂/yr',
    cost: '₹6,500 (payback in 2.7 yrs)',
    payback: '2.7 years',
    impact: 42,
    desc: 'Real-time appliance-level monitoring catches phantom loads and wasteful usage. Studies show 8–12% bill reduction from awareness alone.',
    steps: ['Install smart meter (Shelly EM or similar)', 'Integrate with EcoWatt AI dashboard', 'Set automated alerts for spikes'],
  },
]

const priorityColor: Record<string, string> = { High: '#ef4444', Medium: '#f59e0b', Low: '#3b82f6' }
const priorityBg: Record<string, string> = { High: 'rgba(239,68,68,0.1)', Medium: 'rgba(245,158,11,0.1)', Low: 'rgba(59,130,246,0.1)' }

export default function Recommendations() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Smart Recommendations</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>AI-curated actions ranked by savings potential for your property</p>
      </div>

      {/* Summary bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { label: 'Total Potential Savings', value: '₹56,480/yr', color: '#10b981', icon: TrendingUp },
          { label: 'CO₂ Reduction Possible', value: '1,970 kg/yr', color: '#34d399', icon: Star },
          { label: 'Recommendations', value: `${recs.length} Actions`, color: '#3b82f6', icon: CheckCircle2 },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="kpi-card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={20} color={color} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color }}>{value}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendation cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {recs.map((rec, i) => (
          <div key={rec.title} className="kpi-card" style={{ padding: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20 }}>
              <div style={{ display: 'flex', gap: 16 }}>
                {/* Rank + icon */}
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 13, background: `${rec.color}18`, border: `1px solid ${rec.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
                    <rec.icon size={22} color={rec.color} />
                  </div>
                  <div style={{ fontSize: 11, color: '#475569', textAlign: 'center', fontWeight: 700 }}>#{i + 1}</div>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700 }}>{rec.title}</h3>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 6, background: priorityBg[rec.priority], color: priorityColor[rec.priority] }}>{rec.priority} Priority</span>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.06)', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.08)' }}>{rec.category}</span>
                  </div>
                  <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6, marginBottom: 14 }}>{rec.desc}</p>

                  {/* Impact bar */}
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                      <span style={{ color: '#64748b' }}>Impact Score</span>
                      <span style={{ color: rec.color, fontWeight: 700 }}>{rec.impact}/100</span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${rec.impact}%`, background: `linear-gradient(90deg, ${rec.color}, ${rec.color}aa)`, borderRadius: 3, transition: 'width 0.6s ease' }} />
                    </div>
                  </div>

                  {/* Steps */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {rec.steps.map((step, si) => (
                      <div key={si} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: '#64748b' }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#94a3b8', flexShrink: 0, marginTop: 1 }}>{si + 1}</div>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: metrics */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 180 }}>
                {[
                  { label: 'Annual Savings', value: rec.savings, color: '#10b981' },
                  { label: 'CO₂ Reduction', value: rec.co2, color: '#34d399' },
                  { label: 'Investment', value: rec.cost, color: '#94a3b8' },
                  { label: 'Payback', value: rec.payback, color: '#f59e0b' },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontSize: 11, color: '#475569', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color }}>{value}</div>
                  </div>
                ))}
                <button className="btn-primary" style={{ padding: '10px', fontSize: 13, marginTop: 4 }}>Get Started</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
