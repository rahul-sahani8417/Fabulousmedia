import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

// Pages
import Home from './pages/Home/Home'
import About from './pages/About/About'
import DigitalServiceHub from './pages/DigitalServiceHub/DigitalServiceHub'
import RevenueMarketing from './pages/RevenueMarketing/RevenueMarketing'
import UxInteractive from './pages/UxInteractive/UxInteractive'
import Caselets from './pages/Caselets/Caselets'
import Portfolio from './pages/Portfolio/Portfolio'
import Blog from './pages/Blog/Blog'
import Contact from './pages/Contact/Contact'
import ServiceDetail from './pages/ServiceDetail/ServiceDetail'
import CaseletDetail from './pages/CaseletDetail/CaseletDetail'
import PlaceholderPage from './pages/PlaceholderPage/PlaceholderPage'

// Page transition wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
  >
    {children}
  </motion.div>
)

export default function App() {
  const location = useLocation()

  return (
    <>
      <Header />
      <main style={{ paddingTop: location.pathname === '/' ? 0 : 'var(--total-header)' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Core pages */}
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/digital-service-hub" element={<PageTransition><DigitalServiceHub /></PageTransition>} />
            <Route path="/revenue-marketing-cro" element={<PageTransition><RevenueMarketing /></PageTransition>} />
            <Route path="/ux-interactive" element={<PageTransition><UxInteractive /></PageTransition>} />
            <Route path="/caselets" element={<PageTransition><Caselets /></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/careers" element={<PageTransition><PlaceholderPage title="Careers" subtitle="Join Our Elite Team" bg="dark" /></PageTransition>} />

            {/* Service pages */}
            <Route path="/services/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
            <Route path="/revenue/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
            <Route path="/ux/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
            <Route path="/industries/:slug" element={<PageTransition><PlaceholderPage title="Industry Solutions" subtitle="Sector-Specific Digital Marketing" /></PageTransition>} />

            {/* Caselet detail */}
            <Route path="/caselets/:slug" element={<PageTransition><CaseletDetail /></PageTransition>} />

            {/* Location pages */}
            <Route path="/location/:city" element={<PageTransition><PlaceholderPage title="Our Office" subtitle="Fabulous Media Location" /></PageTransition>} />

            {/* Legal */}
            <Route path="/privacy-policy" element={<PageTransition><PlaceholderPage title="Privacy Policy" subtitle="How we handle your data" /></PageTransition>} />
            <Route path="/terms" element={<PageTransition><PlaceholderPage title="Terms of Service" subtitle="Our terms & conditions" /></PageTransition>} />
            <Route path="/sitemap" element={<PageTransition><PlaceholderPage title="Sitemap" subtitle="Navigate our website" /></PageTransition>} />

            {/* 404 */}
            <Route path="*" element={<PageTransition><PlaceholderPage title="404 — Page Not Found" subtitle="The page you're looking for doesn't exist." bg="dark" /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
