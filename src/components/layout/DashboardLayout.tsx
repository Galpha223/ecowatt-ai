import { useState } from 'react'
import Sidebar from './Sidebar'
import TopNav from './TopNav'
import type { Page } from '../../App'
import DashboardHome from '../../pages/DashboardHome'
import Forecast from '../../pages/Forecast'
import SolarCalculator from '../../pages/SolarCalculator'
import Analytics from '../../pages/Analytics'
import CarbonImpact from '../../pages/CarbonImpact'
import Recommendations from '../../pages/Recommendations'
import AdminPage from '../../pages/AdminPage'
import SettingsPage from '../../pages/SettingsPage'
import ReportsPage from '../../pages/ReportsPage'

interface Props {
  page: Page
  navigate: (p: Page) => void
}

export default function DashboardLayout({ page, navigate }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <DashboardHome />
      case 'forecast': return <Forecast />
      case 'solar': return <SolarCalculator />
      case 'analytics': return <Analytics />
      case 'carbon': return <CarbonImpact />
      case 'recommendations': return <Recommendations />
      case 'admin': return <AdminPage />
      case 'settings': return <SettingsPage />
      case 'reports': return <ReportsPage />
      default: return <DashboardHome />
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#080d12' }}>
      <Sidebar page={page} navigate={navigate} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopNav navigate={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 28px' }}>
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
