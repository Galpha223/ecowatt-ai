import { useState } from 'react'
import {
  Zap, ArrowRight, TrendingUp, Sun, Leaf, Shield, ChevronDown,
  CheckCircle2, Star, Users, DollarSign, Activity, BarChart3
} from 'lucide-react'
import type { Page } from '../App'

interface Props { navigate: (p: Page) => void }

const stats = [
  { icon: DollarSign, label: '₹ Saved', value: '₹84 Cr+', color: '#10b981' },
  { icon: Leaf, label: 'CO₂ Reduced', value: '12,400 T', color: '#34d399' },
  { icon: Users, label: 'Active Users', value: '52,000+', color: '#3b82f6' },
  { icon: Activity, label: 'Forecast Accuracy', value: '96.4%', color: '#f59e0b' },
]

const features = [
  { icon: TrendingUp, title: 'AI-Powered Forecasting', desc: 'Prophet, ARIMA & LSTM models deliver 96%+ accurate energy consumption forecasts up to 12 months ahead.', color: '#10b981' },
  { icon: Sun, title: 'Rooftop Solar ROI', desc: 'Calculate payback period, annual savings, and 25-year profit projections with subsidy-aware cost modeling.', color: '#f59e0b' },
  { icon: Leaf, title: 'Carbon Footprint Tracker', desc: 'Measure your environmental impact and visualize CO₂ reduction with solar adoption — in real trees planted.', color: '#34d399' },
  { icon: BarChart3, title: 'Smart Analytics', desc: 'Appliance-wise breakdown, seasonal trends, peak-hour analysis, and financial projections in one dashboard.', color: '#3b82f6' },
  { icon: Shield, title: 'MNRE Compliant', desc: 'Built on India\'s national renewable energy data standards with real-time tariff and subsidy updates.', color: '#a78bfa' },
  { icon: Zap, title: 'Instant Recommendations', desc: 'AI-curated action cards tell you exactly which changes deliver the highest ROI for your household.', color: '#fb923c' },
]

const workflow = [
  { step: '01', title: 'Upload Data', desc: 'Upload CSV bills or enter monthly readings manually' },
  { step: '02', title: 'AI Forecast', desc: 'Choose your model — Prophet, ARIMA or LSTM predicts future usage' },
  { step: '03', title: 'Solar Analysis', desc: 'Enter roof area and location for a personalized solar ROI report' },
  { step: '04', title: 'Savings Report', desc: 'Download a PDF report with charts and 25-year financial projections' },
]

const testimonials = [
  { name: 'Priya Nair', role: 'Homeowner, Bengaluru', text: 'EcoWatt AI helped me reduce my electricity bill by ₹4,200/month. The solar calculator was spot-on — my system paid back in 4.2 years exactly as predicted.', rating: 5 },
  { name: 'Arjun Mehta', role: 'SME Owner, Mumbai', text: 'We deployed 40kW solar after using this platform. The forecast accuracy is incredible — within 2% of our actual consumption every month.', rating: 5 },
  { name: 'Deepa Krishnan', role: 'Sustainability Officer, Chennai', text: 'Best tool for corporate carbon reporting. The CO₂ impact tracker and MNRE-compliant reports save us hours every quarter.', rating: 5 },
]

const faqs = [
  { q: 'How accurate are the energy forecasts?', a: 'Our models achieve 96.4% accuracy on average, validated against real DISCOM billing data across 50+ cities.' },
  { q: 'Does it support net-metering calculations?', a: 'Yes. The solar calculator includes net-metering tariffs, DISCOM-specific buyback rates, and PM Surya Ghar subsidy amounts.' },
  { q: 'Can SMEs with 3-phase connections use EcoWatt AI?', a: 'Absolutely. Commercial tariff slabs, TOD pricing, and contract demand analysis are fully supported.' },
  { q: 'Is my billing data secure?', a: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never share your data with third parties.' },
]

const pricing = [
  { name: 'Starter', price: '₹0', period: '/month', features: ['1 property', '3-month forecast', 'Solar basic calculator', 'PDF reports'], cta: 'Get Started', highlight: false },
  { name: 'Pro', price: '₹499', period: '/month', features: ['5 properties', '12-month forecast', 'Advanced solar ROI', 'API access', 'Priority support', 'Carbon certificates'], cta: 'Start Free Trial', highlight: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Unlimited properties', 'Custom ML models', 'White-label option', 'Dedicated CSM', 'SLA guarantee', 'On-premise option'], cta: 'Contact Sales', highlight: false },
]

export default function Landing({ navigate }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div style={{ background: '#080d12', color: '#f1f5f9', fontFamily: 'Inter, sans-serif', overflowX: 'hidden' }}>
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(8,13,18,0.85)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', gap: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,#10b981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9' }}>EcoWatt <span style={{ color: '#10b981' }}>AI</span></span>
        </div>
        <div style={{ display: 'flex', gap: 28, marginLeft: 32 }}>
          {['Features', 'How It Works', 'Pricing', 'About'].map(item => (
            <span key={item} style={{ fontSize: 14, color: '#94a3b8', cursor: 'pointer', fontWeight: 500 }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f1f5f9')}
              onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
            >{item}</span>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
          <button className="btn-secondary" style={{ padding: '8px 20px', fontSize: 14 }} onClick={() => navigate('login')}>Sign In</button>
          <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 14 }} onClick={() => navigate('signup')}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden', padding: '80px 40px',
        background: 'radial-gradient(ellipse at 30% 20%, rgba(16,185,129,0.12) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(59,130,246,0.1) 0%, transparent 50%), #080d12',
      }}>
        {/* Floating grid dots */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          {/* Left */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', marginBottom: 24 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
              <span style={{ fontSize: 13, color: '#10b981', fontWeight: 600 }}>Powered by Generative AI · MNRE Partner</span>
            </div>
            <h1 style={{ fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 20, letterSpacing: '-0.02em' }}>
              Forecast Your Energy.
              <br />
              <span className="gradient-text">Maximize Your Savings.</span>
            </h1>
            <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
              India's most accurate AI energy forecasting platform for households and SMEs. Predict consumption, calculate solar ROI, and cut your bills — all in one dashboard.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40 }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => navigate('signup')}>
                Start Forecasting <ArrowRight size={16} />
              </button>
              <button className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('dashboard')}>
                Explore Dashboard
              </button>
            </div>
            {/* Trust badges */}
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {['MNRE Approved', 'ISO 27001', 'SOC 2 Type II', '99.9% Uptime'].map(badge => (
                <div key={badge} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#64748b' }}>
                  <CheckCircle2 size={13} color="#10b981" />
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Smart home illustration via Unsplash + floating cards */}
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 40px 120px rgba(16,185,129,0.12)' }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format"
                alt="Smart solar home with energy visualization"
                style={{ width: '100%', display: 'block' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(8,13,18,0.8) 100%)' }} />
            </div>

            {/* Floating card 1 */}
            <div className="glass" style={{ position: 'absolute', top: -16, right: -20, borderRadius: 16, padding: '14px 18px', minWidth: 180 }}>
              <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Monthly Savings</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#10b981' }}>₹3,840</div>
              <div style={{ fontSize: 11, color: '#10b981' }}>▲ 18% vs last month</div>
            </div>

            {/* Floating card 2 */}
            <div className="glass" style={{ position: 'absolute', bottom: 20, left: -24, borderRadius: 16, padding: '14px 18px', minWidth: 200 }}>
              <div style={{ fontSize: 11, color: '#64748b', marginBottom: 6 }}>Forecast Accuracy</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#f59e0b' }}>96.4%</div>
                <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '96.4%', background: 'linear-gradient(90deg,#f59e0b,#fbbf24)', borderRadius: 3 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 40px', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} style={{ textAlign: 'center', padding: '24px 16px' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <Icon size={22} color={color} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color, marginBottom: 4 }}>{value}</div>
              <div style={{ fontSize: 14, color: '#64748b' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 20, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', fontSize: 13, color: '#10b981', fontWeight: 600, marginBottom: 16 }}>FEATURES</div>
            <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Everything You Need to<br /><span className="gradient-text">Go Green & Save More</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="kpi-card" style={{ cursor: 'default' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={20} color={color} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '80px 40px', background: 'radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.06) 0%, transparent 70%)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 20, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', fontSize: 13, color: '#60a5fa', fontWeight: 600, marginBottom: 16 }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.02em' }}>From Data to Savings<br />in 4 Simple Steps</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
            {workflow.map(({ step, title, desc }, i) => (
              <div key={step} style={{ textAlign: 'center', position: 'relative', padding: '0 16px' }}>
                {i < workflow.length - 1 && (
                  <div style={{ position: 'absolute', top: 28, left: '60%', right: 0, height: 1, background: 'linear-gradient(90deg, rgba(16,185,129,0.4), rgba(16,185,129,0.1))' }} />
                )}
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(16,185,129,0.12)', border: '2px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 18, fontWeight: 800, color: '#10b981' }}>
                  {step}
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(26px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Trusted by <span className="gradient-text">52,000+ Users</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {testimonials.map(({ name, role, text, rating }) => (
              <div key={name} className="kpi-card">
                <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                  {Array.from({ length: rating }).map((_, i) => <Star key={i} size={14} color="#f59e0b" fill="#f59e0b" />)}
                </div>
                <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.7, marginBottom: 20 }}>"{text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#10b981,#3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'white' }}>
                    {name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{name}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '80px 40px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 20, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', fontSize: 13, color: '#f59e0b', fontWeight: 600, marginBottom: 16 }}>PRICING</div>
            <h2 style={{ fontSize: 'clamp(26px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Simple, Transparent Pricing</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {pricing.map(({ name, price, period, features: feats, cta, highlight }) => (
              <div key={name} style={{
                borderRadius: 24, padding: 32,
                background: highlight ? 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(59,130,246,0.08))' : 'rgba(255,255,255,0.04)',
                border: highlight ? '1px solid rgba(16,185,129,0.35)' : '1px solid rgba(255,255,255,0.08)',
                position: 'relative', backdropFilter: 'blur(20px)',
                boxShadow: highlight ? '0 20px 60px rgba(16,185,129,0.12)' : 'none',
              }}>
                {highlight && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#10b981,#059669)', borderRadius: 20, padding: '4px 16px', fontSize: 12, fontWeight: 700, color: 'white' }}>MOST POPULAR</div>}
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{name}</h3>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: 36, fontWeight: 800, color: highlight ? '#10b981' : '#f1f5f9' }}>{price}</span>
                  <span style={{ fontSize: 14, color: '#64748b' }}>{period}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                  {feats.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#94a3b8' }}>
                      <CheckCircle2 size={14} color="#10b981" />
                      {f}
                    </div>
                  ))}
                </div>
                <button
                  className={highlight ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '100%' }}
                  onClick={() => navigate('signup')}
                >{cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(26px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map(({ q, a }, i) => (
              <div key={i} style={{ borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', background: 'rgba(255,255,255,0.03)' }}>
                <div
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ padding: '18px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 15, fontWeight: 600 }}
                >
                  {q}
                  <ChevronDown size={16} color="#64748b" style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </div>
                {openFaq === i && (
                  <div style={{ padding: '0 24px 18px', fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', borderRadius: 28, padding: '60px 40px', background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.1))', border: '1px solid rgba(16,185,129,0.25)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(16,185,129,0.12)', filter: 'blur(40px)' }} />
          <h2 style={{ fontSize: 'clamp(24px,4vw,42px)', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.02em' }}>
            Start Saving <span className="gradient-text">Today</span>
          </h2>
          <p style={{ fontSize: 16, color: '#94a3b8', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
            Join 52,000+ households and businesses across India using AI to slash energy bills and go solar with confidence.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ fontSize: 16, padding: '14px 36px', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => navigate('signup')}>
              Get Started Free <ArrowRight size={16} />
            </button>
            <button className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('dashboard')}>
              View Demo Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '48px 40px 32px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#10b981,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={14} color="white" fill="white" />
                </div>
                <span style={{ fontSize: 16, fontWeight: 800 }}>EcoWatt AI</span>
              </div>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, maxWidth: 280 }}>India's most accurate AI-powered energy forecasting and solar ROI platform. Built for the renewable energy revolution.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'API', 'Changelog'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'MNRE Compliance'] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{title}</h4>
                {links.map(link => (
                  <div key={link} style={{ fontSize: 13, color: '#64748b', marginBottom: 10, cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#94a3b8')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
                  >{link}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13, color: '#475569' }}>
            <span>© 2024 EcoWatt AI Technologies Pvt. Ltd. All rights reserved.</span>
            <span>Made with 💚 in India · MNRE · Smart Grid · CERC</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
