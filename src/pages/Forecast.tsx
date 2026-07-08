import { useState, useRef } from 'react'
import { CloudUpload, Download, TrendingUp, CheckCircle2, AlertCircle } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts'

const models = [
  { id: 'prophet', label: 'Prophet', desc: 'Best for seasonal patterns', accuracy: '96.4%' },
  { id: 'arima', label: 'ARIMA', desc: 'Classic time-series', accuracy: '94.1%' },
  { id: 'lstm', label: 'LSTM', desc: 'Deep learning neural net', accuracy: '97.2%' },
]

const periods = ['1 Month', '3 Months', '6 Months', '12 Months']

const generateForecastData = (months: number) => {
  const history = [
    { period: 'Jan', kwh: 380, type: 'actual' }, { period: 'Feb', kwh: 340, type: 'actual' },
    { period: 'Mar', kwh: 310, type: 'actual' }, { period: 'Apr', kwh: 420, type: 'actual' },
    { period: 'May', kwh: 510, type: 'actual' }, { period: 'Jun', kwh: 580, type: 'actual' },
    { period: 'Jul', kwh: 620, type: 'actual' },
  ]
  const forecasts = [
    { period: 'Aug', kwh: 560, lower: 520, upper: 600, type: 'forecast' },
    { period: 'Sep', kwh: 490, lower: 450, upper: 530, type: 'forecast' },
    { period: 'Oct', kwh: 400, lower: 370, upper: 430, type: 'forecast' },
    { period: 'Nov', kwh: 360, lower: 330, upper: 390, type: 'forecast' },
    { period: 'Dec', kwh: 390, lower: 360, upper: 420, type: 'forecast' },
    { period: 'Jan\'25', kwh: 370, lower: 340, upper: 400, type: 'forecast' },
    { period: 'Feb\'25', kwh: 330, lower: 300, upper: 360, type: 'forecast' },
    { period: 'Mar\'25', kwh: 300, lower: 275, upper: 325, type: 'forecast' },
    { period: 'Apr\'25', kwh: 405, lower: 378, upper: 432, type: 'forecast' },
    { period: 'May\'25', kwh: 495, lower: 462, upper: 528, type: 'forecast' },
    { period: 'Jun\'25', kwh: 565, lower: 530, upper: 600, type: 'forecast' },
    { period: 'Jul\'25', kwh: 605, lower: 570, upper: 640, type: 'forecast' },
  ]
  const forecastSlice = months === 1 ? 1 : months === 3 ? 3 : months === 6 ? 6 : 12
  return [...history, ...forecasts.slice(0, forecastSlice)]
}

const metrics = [
  { label: 'RMSE', value: '18.4', desc: 'Root Mean Square Error (kWh)', good: true },
  { label: 'MAE', value: '14.2', desc: 'Mean Absolute Error (kWh)', good: true },
  { label: 'MAPE', value: '3.6%', desc: 'Mean Absolute Percentage Error', good: true },
  { label: 'R²', value: '0.964', desc: 'Coefficient of Determination', good: true },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  const item = payload[0]?.payload
  return (
    <div style={{ background: '#0f1923', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 16px', fontSize: 13 }}>
      <div style={{ color: '#94a3b8', marginBottom: 8 }}>{label}</div>
      {item?.type === 'forecast' ? (
        <>
          <div style={{ color: '#f59e0b', fontWeight: 600, marginBottom: 4 }}>Forecast: {item.kwh} kWh</div>
          <div style={{ color: '#64748b', fontSize: 12 }}>Range: {item.lower}–{item.upper} kWh</div>
        </>
      ) : (
        <div style={{ color: '#10b981', fontWeight: 600 }}>Actual: {item?.kwh} kWh</div>
      )}
    </div>
  )
}

export default function Forecast() {
  const [selectedModel, setSelectedModel] = useState('prophet')
  const [selectedPeriod, setSelectedPeriod] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [fileName, setFileName] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const months = [1, 3, 6, 12][selectedPeriod]
  const data = generateForecastData(months)
  const splitAt = 7

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.02em' }}>Energy Forecast</h1>
        <p style={{ color: '#64748b', fontSize: 15 }}>Upload historical data and get AI-powered consumption predictions</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Upload */}
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Data Upload</h3>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>Upload CSV with monthly consumption data</p>
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setUploaded(true); setFileName(e.dataTransfer.files[0]?.name || 'data.csv') }}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragging ? '#10b981' : uploaded ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: 16, padding: '32px 24px', textAlign: 'center', cursor: 'pointer',
              background: dragging ? 'rgba(16,185,129,0.06)' : uploaded ? 'rgba(16,185,129,0.04)' : 'rgba(255,255,255,0.02)',
              transition: 'all 0.2s',
            }}
          >
            <input ref={fileRef} type="file" accept=".csv" style={{ display: 'none' }} onChange={e => { if (e.target.files?.[0]) { setUploaded(true); setFileName(e.target.files[0].name) } }} />
            {uploaded ? (
              <>
                <CheckCircle2 size={32} color="#10b981" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontSize: 14, fontWeight: 600, color: '#10b981' }}>{fileName}</div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Click to replace</div>
              </>
            ) : (
              <>
                <CloudUpload size={32} color="#64748b" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Drag & drop CSV file here</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>or click to browse · max 10MB</div>
              </>
            )}
          </div>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#64748b' }}>
            <AlertCircle size={13} color="#f59e0b" />
            CSV format: Date, Consumption_kWh, Bill_INR · <span style={{ color: '#10b981', cursor: 'pointer' }}>Download sample</span>
          </div>
        </div>

        {/* Manual entry */}
        <div className="kpi-card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Manual Entry</h3>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>Enter last 3 months of billing data</p>
          {['June 2024', 'May 2024', 'April 2024'].map(month => (
            <div key={month} style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>{month}</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input placeholder="Units (kWh)" style={{ fontSize: 13 }} />
                <input placeholder="Bill (₹)" style={{ fontSize: 13 }} />
              </div>
            </div>
          ))}
          <button className="btn-primary" style={{ width: '100%', marginTop: 4, padding: '10px', fontSize: 14 }}>Save Data</button>
        </div>
      </div>

      {/* Model + period selectors */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="kpi-card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Select AI Model</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {models.map(({ id, label, desc, accuracy }) => (
              <div
                key={id}
                onClick={() => setSelectedModel(id)}
                style={{
                  padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
                  border: `1px solid ${selectedModel === id ? 'rgba(16,185,129,0.35)' : 'rgba(255,255,255,0.08)'}`,
                  background: selectedModel === id ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.03)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', border: `2px solid ${selectedModel === id ? '#10b981' : '#475569'}`, background: selectedModel === id ? '#10b981' : 'transparent', transition: 'all 0.15s' }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: selectedModel === id ? '#10b981' : '#f1f5f9' }}>{label}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{desc}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#34d399' }}>{accuracy}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="kpi-card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Forecast Period</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {periods.map((p, i) => (
              <div
                key={p}
                onClick={() => setSelectedPeriod(i)}
                style={{
                  padding: '14px', borderRadius: 12, cursor: 'pointer', textAlign: 'center',
                  border: `1px solid ${selectedPeriod === i ? 'rgba(16,185,129,0.35)' : 'rgba(255,255,255,0.08)'}`,
                  background: selectedPeriod === i ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.03)',
                  fontSize: 14, fontWeight: 600,
                  color: selectedPeriod === i ? '#10b981' : '#94a3b8',
                  transition: 'all 0.15s',
                }}
              >{p}</div>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: 20, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <TrendingUp size={16} /> Run Forecast
          </button>
          <button className="btn-secondary" style={{ width: '100%', marginTop: 10, padding: '10px', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Download size={14} /> Download PDF Report
          </button>
        </div>
      </div>

      {/* Forecast chart */}
      <div className="kpi-card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>Forecast Results</h3>
            <p style={{ fontSize: 12, color: '#64748b' }}>Historical vs {models.find(m => m.id === selectedModel)?.label} Forecast · Confidence bands shown</p>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
            {[{ color: '#10b981', label: 'Actual' }, { color: '#f59e0b', label: 'Forecast' }, { color: 'rgba(245,158,11,0.2)', label: 'Confidence Band' }].map(({ color, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 12, height: 3, background: color, borderRadius: 2 }} />
                <span style={{ color: '#64748b' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="gActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x={data[splitAt - 1]?.period} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" label={{ value: 'Forecast →', position: 'top', fill: '#64748b', fontSize: 11 }} />
            <Area type="monotone" dataKey="upper" stroke="none" fill="rgba(245,158,11,0.12)" name="Upper bound" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="rgba(8,13,18,1)" name="Lower bound" />
            <Area type="monotone" dataKey={(d: any) => d.type === 'actual' ? d.kwh : null} stroke="#10b981" strokeWidth={2.5} fill="url(#gActual)" connectNulls={false} name="Actual kWh" dot={{ fill: '#10b981', r: 3 }} />
            <Area type="monotone" dataKey={(d: any) => d.type === 'forecast' ? d.kwh : null} stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="5 3" fill="url(#gForecast)" connectNulls={false} name="Forecast kWh" dot={{ fill: '#f59e0b', r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Accuracy metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {metrics.map(({ label, value, desc }) => (
          <div key={label} className="kpi-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#10b981', marginBottom: 6 }}>{value}</div>
            <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.4 }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
