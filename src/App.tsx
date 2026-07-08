import { useState } from 'react'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import DashboardLayout from './components/layout/DashboardLayout'

export type Page =
  | 'landing'
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'forecast'
  | 'solar'
  | 'analytics'
  | 'carbon'
  | 'recommendations'
  | 'reports'
  | 'admin'
  | 'settings'

export default function App() {
  const [page, setPage] = useState<Page>('landing')
  const navigate = (p: Page) => setPage(p)

  if (page === 'landing') return <Landing navigate={navigate} />
  if (page === 'login') return <Login navigate={navigate} />
  if (page === 'signup') return <Signup navigate={navigate} />

  return <DashboardLayout page={page} navigate={navigate} />
}
