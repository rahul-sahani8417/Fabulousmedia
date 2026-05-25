import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, TrendingUp, Users, BarChart2, Mail, MessageSquare } from 'lucide-react'

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const services = [
  { icon: <Zap size={26} />, title: 'Marketing Automation', desc: 'Automate your marketing funnel with drip campaigns, live chat, and intelligent chatbots that nurture leads 24/7.', to: '/revenue/drip-marketing', sub: ['Drip Marketing', 'Live Chat for Business', 'Chatbots for Business'] },
  { icon: <TrendingUp size={26} />, title: 'Inbound Marketing', desc: 'Attract, engage, and delight customers with content-led inbound strategies that build lasting relationships.', to: '/services/content-marketing', sub: ['Content Marketing', 'Email Marketing'] },
  { icon: <BarChart2 size={26} />, title: 'Conversion Rate Optimization', desc: 'Scientifically improve your conversion rates with data-driven CRO, landing page optimisation, and funnel analysis.', to: '/revenue/landing-pages', sub: ['Landing Pages & Funnels', 'Buyer Persona'] },
  { icon: <Users size={26} />, title: 'B2B Marketing', desc: 'Targeted B2B campaigns that reach decision-makers, build pipeline, and accelerate enterprise growth.', to: '/revenue/entrepreneur', sub: ['Entrepreneur'] },
]

const results = [
  { val: '340%', label: 'Average Lead Increase' },
  { val: '220%', label: 'Average Revenue Growth' },
  { val: '4.2x', label: 'Average ROI' },
  { val: '98%', label: 'Client Retention' },
]

export default function RevenueMarketing() {
  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>Revenue Focus</motion.div>
            <motion.h1 variants={fadeUp} className="section-title section-title-white text-xl" style={{ maxWidth: 680 }}>
              Revenue Marketing <span>& CRO</span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 560, marginTop: 16, lineHeight: 1.75 }}>
              We don't just drive traffic — we convert it into revenue. Our CRO and revenue marketing expertise turns your marketing spend into compounding business growth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Results strip */}
      <section style={{ background: '#e8000d', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
            {results.map((r, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '20px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.2)' : 'none' }}>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2.5rem', color: 'white', lineHeight: 1 }}>{r.val}</div>
                <div style={{ fontFamily: 'Montserrat', fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 6 }}>{r.label}</div>
              </div>
            ))}
          </div>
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
                <div className="icon-box service-icon-box" style={{ marginBottom: 20, width: 56, height: 56, background: 'rgba(232,0,13,0.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.1rem', marginBottom: 10 }}>{s.title}</h2>
                <p style={{ fontSize: '0.87rem', color: '#666', lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                <ul style={{ marginBottom: 20 }}>
                  {s.sub.map(sub => (
                    <li key={sub} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: '0.83rem', color: '#444', borderBottom: '1px solid #f5f5f5' }}>
                      <span style={{ width: 5, height: 5, background: '#e8000d', borderRadius: '50%', flexShrink: 0 }} />{sub}
                    </li>
                  ))}
                </ul>
                <Link to={s.to} className="service-card-link">Explore <ArrowRight size={14} /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: 'white', marginBottom: 16 }}>Ready to Multiply Your Revenue?</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Get a free CRO audit and revenue marketing strategy for your business.</p>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>Get Free Audit <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
