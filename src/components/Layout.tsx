import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Castle, ChevronUp, CircleUserRound, Moon, Newspaper, ShieldCheck, Sun, Star, Menu, X, ArrowUpRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

const navigation = [
  { to: '/', label: 'Главная', icon: Castle },
  { to: '/cabinet', label: 'Кабинет', icon: CircleUserRound },
  { to: '/news', label: 'Новости', icon: Newspaper },
  { to: '/rules', label: 'Правила', icon: ShieldCheck },
  { to: '/credits', label: 'Благодарности', icon: Star },
]

function ScenicBackground() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1400], [0, -110])
  return (
    <div className="scenic-background" aria-hidden="true">
      <motion.picture className="scenic-picture" style={{ y }}>
        <img className="scenic-image day-image" src="/aincrad-day.webp" alt="" />
        <img className="scenic-image night-image" src="/aincrad-night.webp" alt="" />
      </motion.picture>
      <div className="scenic-vignette" />
      <div className="scenic-wash" />
    </div>
  )
}

function ThemeButton() {
  const { theme, preference, toggleTheme } = useTheme()
  const Icon = theme === 'day' ? Sun : Moon
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Переключить тему. Сейчас ${theme === 'day' ? 'день' : 'ночь'}.`} title={`Тема: ${preference === 'auto' ? 'автоматически' : theme === 'day' ? 'день' : 'ночь'}`}>
      <span className={`theme-toggle-icon ${theme === 'day' ? 'is-active' : ''}`}><Sun size={17} /></span>
      <span className={`theme-toggle-icon ${theme === 'night' ? 'is-active' : ''}`}><Moon size={17} /></span>
      <span className="theme-toggle-thumb"><Icon size={15} /></span>
    </button>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><Castle size={22} strokeWidth={1.5} /></span>
          <span className="brand-name">Anireil<span>SAO</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={15} strokeWidth={1.8} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions"><ThemeButton /><button className="mobile-menu-button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button></div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-nav" initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                <Icon size={17} /><span>{label}</span><ArrowUpRight size={14} />
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
      <span className="route-announcer" aria-live="polite">{location.pathname}</span>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand"><Castle size={21} /><span>AnireilSAO</span></Link>
        <p>Поднимись над облаками.</p>
        <div className="footer-links"><a href="https://github.com/anireilst/AnireilSAO-Releases" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a><a href="https://discord.gg/QyjJCbxjMx" target="_blank" rel="noreferrer">Сообщество <ArrowUpRight size={12} /></a></div>
        <span className="footer-copy">© {new Date().getFullYear()} AnireilSAO · Проект от Anireil</span>
      </div>
    </footer>
  )
}

export function Layout() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [250, 500], [0, 1])
  const [showTop, setShowTop] = useState(false)
  const location = useLocation()
  const outlet = useOutlet()
  const reduce = useReducedMotion()
  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 450)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return (
    <div className="app-shell">
      <ScenicBackground />
      <Header />
      <main className="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <motion.button className="back-to-top" style={{ opacity, pointerEvents: showTop ? 'auto' : 'none' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Наверх" tabIndex={showTop ? 0 : -1}>
        <ChevronUp size={20} />
      </motion.button>
    </div>
  )
}
