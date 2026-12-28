import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { ThemeProvider } from './hooks/useTheme'
import { ToastProvider } from './components/Toast'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { CabinetPage } from './pages/CabinetPage'
import { NewsPage } from './pages/NewsPage'
import { RulesPage } from './pages/RulesPage'
import { CreditsPage } from './pages/CreditsPage'
import './styles.css'
import './ui-fixes.css'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="cabinet" element={<CabinetPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="rules" element={<RulesPage />} />
        <Route path="credits" element={<CreditsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
