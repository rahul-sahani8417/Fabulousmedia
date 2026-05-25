import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Share2, Target, FileText, Globe, Zap, Users, BarChart2, Mail, TrendingUp, Shield } from 'lucide-react'

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const services = [
  { icon: <Share2 size={26} />, title: 'Social Media Marketing', desc: 'Strategic social presence that builds community, drives engagement, and converts followers into customers.', to: '/services/social-media-marketing', sub: ['Social Media Marketing', 'Facebook Marketing', 'Influencer Marketing'] },
  { icon: <Target size={26} />, title: 'PPC & Paid Ads', desc: 'Laser-targeted paid campaigns across Google, Meta & LinkedIn that maximise every rupee of ad spend.', to: '/services/ppc-paid-ads', sub: ['PPC & Paid Ads', 'Google Ads'] },
  { icon: <FileText size={26} />, title: 'Content Marketing', desc: 'Compelling content strategy and execution that educates your audience and builds lasting brand authority.', to: '/services/content-marketing', sub: ['Content Marketing', 'Social Media Management', 'Infographics'] },
  { icon: <Search size={26} />, title: 'SEO & Organic Search', desc: 'Technical SEO, on-page optimisation, and link building that drive consistent, compounding organic growth.', to: '/services/seo', sub: ['SEO Services', 'SEO Audit', 'Speed Optimization'] },
  { icon: <Shield size={26} />, title: 'Reputation Management', desc: 'Protect and enhance your brand reputation across all digital channels with proactive ORM strategies.', to: '/services/orm', sub: ['Digital PR', 'Press Release', 'Online Reputation Management'] },
  { icon: <Globe size={26} />, title: 'Integrated Marketing', desc: 'Full-funnel marketing campaigns that seamlessly blend digital and traditional channels for maximum impact.', to: '/services/integrated-digital-marketing', sub: ['Outdoor Marketing'] },
]

export default function DigitalServiceHub() {
  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>What We Offer</motion.div>
            <motion.h1 variants={fadeUp} className="section-title section-title-white text-xl" style={{ maxWidth: 680 }}>
              Digital Service <span>Hub</span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 560, marginTop: 16, lineHeight: 1.75 }}>
              A complete suite of digital growth services — each one precision-engineered to deliver measurable business results.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="service-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="icon-box service-icon-box" style={{ marginBottom: 20, width: 56, height: 56, background: 'rgba(232,0,13,0.08)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.05rem', marginBottom: 10 }}>{s.title}</h2>
                <p style={{ fontSize: '0.87rem', color: '#666', lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                <ul style={{ marginBottom: 20 }}>
                  {s.sub.map(sub => (
                    <li key={sub} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: '0.82rem', color: '#444', borderBottom: '1px solid #f5f5f5' }}>
                      <span style={{ width: 5, height: 5, background: '#e8000d', borderRadius: '50%', flexShrink: 0 }} />
                      {sub}
                    </li>
                  ))}
                </ul>
                <Link to={s.to} className="service-card-link">
                  Learn More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: 'white', marginBottom: 16 }}>
              Which Service Do You Need?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Let our experts build a custom strategy for your specific business goals.</p>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>
              Get Free Consultation <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
