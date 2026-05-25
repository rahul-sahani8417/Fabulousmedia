import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Monitor, Globe, Zap, Layout, Package, Code } from 'lucide-react'

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const services = [
  { icon: <Monitor size={26} />, title: 'Website Design', desc: 'Premium, high-converting websites that merge stunning visuals with seamless user experience and performance.', to: '/ux/website-redesign', sub: ['Website Redesign', 'Landing Page', 'Microsites', 'Ecommerce Website'] },
  { icon: <Layout size={26} />, title: 'UI & UX Design', desc: 'User-centric design that reduces friction, improves conversions, and creates memorable brand experiences.', to: '/ux/ui-ux-design', sub: ['Website Design'] },
  { icon: <Globe size={26} />, title: 'Web Services', desc: 'Complete web infrastructure including premium hosting, domain management, and Google Workspace setup.', to: '/ux/hosting', sub: ['Hosting', 'Domain', 'G-Suite'] },
  { icon: <Zap size={26} />, title: 'Branding', desc: 'Strategic brand identity that communicates your unique value and makes you instantly recognisable in a crowded market.', to: '/ux/logo-design', sub: ['Logo', 'Print Design'] },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'Understand your brand, goals, target audience, and competitive landscape.' },
  { step: '02', title: 'Wireframing', desc: 'Create detailed wireframes and user journey maps before any visual design.' },
  { step: '03', title: 'Visual Design', desc: 'Craft pixel-perfect designs that align with your brand and delight users.' },
  { step: '04', title: 'Development', desc: 'Clean, fast, responsive code built for performance and scalability.' },
  { step: '05', title: 'Launch & Optimise', desc: 'Go live with ongoing CRO testing and performance monitoring.' },
]

export default function UxInteractive() {
  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>Design & Technology</motion.div>
            <motion.h1 variants={fadeUp} className="section-title section-title-white text-xl" style={{ maxWidth: 680 }}>
              UX & <span>Interactive</span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 560, marginTop: 16, lineHeight: 1.75 }}>
              Where design meets performance. We create digital experiences that not only look extraordinary — they convert visitors into customers.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 28 }}>
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="service-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <div style={{ width: 56, height: 56, background: 'rgba(232,0,13,0.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <div style={{ color: '#e8000d' }}>{s.icon}</div>
                </div>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.1rem', marginBottom: 10 }}>{s.title}</h2>
                <p style={{ fontSize: '0.87rem', color: '#666', lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                <ul style={{ marginBottom: 20 }}>
                  {s.sub.map(sub => (
                    <li key={sub} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: '0.83rem', color: '#444', borderBottom: '1px solid #f5f5f5' }}>
                      <span style={{ width: 5, height: 5, background: '#e8000d', borderRadius: '50%', flexShrink: 0 }} />{sub}
                    </li>
                  ))}
                </ul>
                <Link to={s.to} className="service-card-link">Learn More <ArrowRight size={14} /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-black">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d', justifyContent: 'center' }}>How We Build</motion.div>
            <motion.h2 variants={fadeUp} className="section-title section-title-white" style={{ fontSize: 'clamp(1.8rem,3vw,2.5rem)' }}>
              Our Design <span>Process</span>
            </motion.h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 20 }}>
            {process.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ textAlign: 'center', padding: '28px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2rem', color: 'rgba(232,0,13,0.4)', marginBottom: 12 }}>{p.step}</div>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 800, color: 'white', fontSize: '0.9rem', marginBottom: 8 }}>{p.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: 'white', marginBottom: 16 }}>Ready for a Website That Converts?</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Let's design a digital experience that your users love and your business needs.</p>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>Start Your Project <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
