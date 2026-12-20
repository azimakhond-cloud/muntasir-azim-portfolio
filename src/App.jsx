import { Suspense, lazy, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'
import PageTransition from './components/PageTransition'
import { useLang } from './context/LanguageContext'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Projects = lazy(() => import('./pages/Projects'))
const SocialAccounts = lazy(() => import('./pages/SocialAccounts'))
const FAQ = lazy(() => import('./pages/FAQ'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Spinner() {
  const { t } = useLang()
  return (
    <div role="status" className="grid min-h-[50vh] place-items-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--brand-1)' }} />
      <span className="sr-only">{t.common.loading}</span>
    </div>
  )
}

/** Short branded splash on first load, removed once the page is ready. */
function Splash() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const finish = () => setTimeout(() => setDone(true), 350)
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })
    const fallback = setTimeout(() => setDone(true), 1800)
    return () => clearTimeout(fallback)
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
  const location = useLocation()
  const { t } = useLang()
  return (
    <MotionConfig reducedMotion="user">
      <Splash />
      <a href="#main" className="skip-link">{t.skip}</a>
      <ScrollToTop />
      <Navbar />
      <main id="main" tabIndex={-1} style={{ outline: 'none', minHeight: '60vh' }}>
        <Suspense fallback={<Spinner />}>
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/social-accounts" element={<SocialAccounts />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </MotionConfig>
  )
}
