import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const industries = [
  { id: 1, name: 'Eden IAS', industry: 'Education', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80', result: '+340% Enquiries', to: '/caselets/eden-ias', desc: 'Complete digital transformation for one of India\'s top IAS coaching institutes.' },
  { id: 2, name: 'Chanakya IAS Academy', industry: 'Education', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', result: '+280% Admissions', to: '/caselets/chanakya-ias', desc: 'Multi-channel digital marketing strategy that tripled enrolment numbers.' },
  { id: 3, name: 'Derma Miracle', industry: 'Dermatology', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', result: '+180% Sales', to: '/caselets/derma-miracle', desc: 'D2C brand building and performance marketing for premium skincare.' },
  { id: 4, name: 'Jewelsify', industry: 'Jewellery', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', result: '+290% Traffic', to: '/caselets/jewelsify', desc: 'Social-first strategy and influencer marketing for luxury jewellery brand.' },
  { id: 5, name: 'IPLTech Electric', industry: 'Automobile', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80', result: '+220% Revenue', to: '/caselets/ipltech', desc: 'Full-funnel digital launch campaign for India\'s EV two-wheeler brand.' },
  { id: 6, name: 'Wellpro', industry: 'Health & Wellness', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', result: '+410% Followers', to: '/caselets/wellpro', desc: 'Social media growth and content strategy for wellness platform.' },
  { id: 7, name: 'Deepak Bajaj', industry: 'Life Coach', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80', result: '+500% Reach', to: '/caselets/deepak-bajaj', desc: 'Personal brand building and digital authority for India\'s leading life coach.' },
  { id: 8, name: 'Gyan Vihar University', industry: 'Education', img: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&q=80', result: '+260% Admissions', to: '/caselets/gyan-vihar', desc: 'University-wide digital strategy driving significant enrolment growth.' },
  { id: 9, name: 'Olive Serviced Apartment', industry: 'Business', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80', result: '+195% Bookings', to: '/caselets/olive', desc: 'Hospitality digital marketing driving direct bookings and brand awareness.' },
]

const cats = ['All', 'Education', 'Dermatology', 'Jewellery', 'Automobile', 'Health & Wellness', 'Life Coach', 'Business']

export default function Caselets() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? industries : industries.filter(i => i.industry === active)

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>Proven Results</motion.div>
            <motion.h1 variants={fadeUp} className="section-title section-title-white text-xl">
              Industries &amp; <span>Caselets</span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 560, marginTop: 16, lineHeight: 1.75 }}>
              Real brands. Real results. Explore how we've driven transformative growth across industries.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Industry stats */}
      <section style={{ background: '#e8000d', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 60, flexWrap: 'wrap' }}>
            {[['500+', 'Brands Served'], ['12+', 'Industries'], ['₹200Cr+', 'Revenue Generated'], ['98%', 'Client Satisfaction']].map(([val, label], i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2rem', color: 'white' }}>{val}</div>
                <div style={{ fontFamily: 'Montserrat', fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          {/* Filter */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
            {cats.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 100,
                  border: '2px solid',
                  borderColor: active === cat ? '#e8000d' : '#e0e0e0',
                  background: active === cat ? '#e8000d' : 'white',
                  color: active === cat ? 'white' : '#555',
                  fontFamily: 'Montserrat',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="portfolio-card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <img src={item.img} alt={item.name} loading="lazy" />
                  <div className="portfolio-overlay">
                    <span className="portfolio-cat-tag">{item.industry}</span>
                    <h3 className="portfolio-item-title">{item.name}</h3>
                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)', marginBottom: 10, lineHeight: 1.6 }}>{item.desc}</p>
                    <div className="portfolio-result-badge">{item.result}</div>
                    <Link to={item.to} className="portfolio-view-btn">
                      View Caselet <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: 'white', marginBottom: 16 }}>
              Want Results Like These?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Apply for an invite and let's create your success story.</p>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>Apply Now <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
