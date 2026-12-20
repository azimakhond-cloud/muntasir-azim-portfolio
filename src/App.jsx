import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'
import { useLang } from './context/LanguageContext'

// Keep route components in the main bundle. This avoids lazy-chunk/Suspense
// timing issues during client-side navigation and makes page changes reliable.
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import SocialAccounts from './pages/SocialAccounts'
import FAQ from './pages/FAQ'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/** Short branded splash on first load, removed once the page is ready. */
function Splash() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const finish = () => setTimeout(() => setDone(true), 350)
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })
    const fallback = setTimeout(() => setDone(true), 1800)
    return () => {
      window.removeEventListener('load', finish)
      clearTimeout(fallback)
    }
  }, [])
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center"
          style={{ background: 'var(--bg)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.span
            className="logo-mark"
            style={{ fontWeight: 800, fontSize: '2rem', color: 'var(--text)' }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            Muntasir Azim
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const { t } = useLang()

  return (
    <MotionConfig reducedMotion="user">
      <Splash />
      <a href="#main" className="skip-link">{t.skip}</a>
      <ScrollToTop />
      <Navbar />
      <main id="main" tabIndex={-1} style={{ outline: 'none', minHeight: '60vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/social-accounts" element={<SocialAccounts />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </MotionConfig>
  )
}
