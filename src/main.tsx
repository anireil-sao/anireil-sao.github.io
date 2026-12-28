import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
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

function PageTransitions() {
  const location = useLocation()
  const reduce = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location.pathname} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reduce ? 0 : 0.2 }}>
        <Routes location={location}>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="cabinet" element={<CabinetPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="rules" element={<RulesPage />} />
            <Route path="credits" element={<CreditsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <PageTransitions />
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
