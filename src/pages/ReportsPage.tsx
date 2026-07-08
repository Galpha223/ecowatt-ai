import { FileText, Download, Calendar, CheckCircle2 } from 'lucide-react'

const reports = [
  { name: 'Energy Consumption Report — July 2024', type: 'Monthly', date: 'Aug 1, 2024', size: '1.2 MB', status: 'Ready' },
  { name: 'Solar ROI Analysis — Q2 2024', type: 'Quarterly', date: 'Jul 5, 2024', size: '2.8 MB', status: 'Ready' },
  { name: 'Carbon Impact Certificate — FY 2023–24', type: 'Annual', date: 'May 15, 2024', size: '0.9 MB', status: 'Ready' },
  { name: '12-Month AI Forecast Report', type: 'Forecast', date: 'Jul 30, 2024', size: '3.4 MB', status: 'Ready' },
  { name: 'BESCOM Bill Analysis — June 2024', type: 'Monthly', date: 'Jul 1, 2024', size: '0.8 MB', status: 'Ready' },
]

const typeColor: Record<string, string> = { Monthly: '#3b82f6', Quarterly: '#a78bfa', Annual: '#f59e0b', Forecast: '#10b981' }

export default function ReportsPage() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Reports</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Download and share your energy reports</p>
      </div>
      <div className="kpi-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>Generated Reports</h3>
          <button className="btn-primary" style={{ padding: '8px 18px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={14} /> Generate New Report
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {reports.map(({ name, type, date, size, status }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${typeColor[type] || '#64748b'}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={17} color={typeColor[type] || '#64748b'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{name}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{date} · {size}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 6, background: `${typeColor[type]}18`, color: typeColor[type] }}>{type}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#10b981' }}>
                <CheckCircle2 size={13} />{status}
              </div>
              <button className="btn-secondary" style={{ padding: '7px 14px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Download size={13} /> PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
