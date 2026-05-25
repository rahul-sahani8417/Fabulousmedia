import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'

const projects = [
  { id: 1, title: 'Eden IAS — Brand Redesign', cat: 'Branding', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&q=80', tags: ['Branding', 'Web Design', 'SEO'] },
  { id: 2, title: 'Jewelsify — E-Commerce', cat: 'Web Design', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=80', tags: ['E-Commerce', 'UX', 'Performance'] },
  { id: 3, title: 'IPLTech Electric — Launch', cat: 'Social Media', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=700&q=80', tags: ['Social Media', 'PPC', 'Video'] },
  { id: 4, title: 'Derma Miracle — D2C', cat: 'Performance', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80', tags: ['Performance', 'Content', 'CRO'] },
  { id: 5, title: 'Wellpro Health App', cat: 'Social Media', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80', tags: ['Social Media', 'Content', 'Influencer'] },
  { id: 6, title: 'Deepak Bajaj — Personal Brand', cat: 'Branding', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=700&q=80', tags: ['Branding', 'Social', 'PR'] },
  { id: 7, title: 'Chanakya IAS Academy', cat: 'SEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80', tags: ['SEO', 'Content', 'Paid Ads'] },
  { id: 8, title: 'Gyan Vihar University', cat: 'Performance', img: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=700&q=80', tags: ['Performance', 'SEO', 'Social'] },
  { id: 9, title: 'Olive Serviced Apartments', cat: 'Web Design', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80', tags: ['Web Design', 'CRO', 'PPC'] },
]

const cats = ['All', 'Branding', 'Web Design', 'Social Media', 'Performance', 'SEO']

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active)

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label" style={{ color: '#e8000d' }}>Our Work</div>
            <h1 className="section-title section-title-white text-xl">
              Portfolio of <span>Excellence</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 520, marginTop: 16, lineHeight: 1.75 }}>
              A curated showcase of transformative campaigns, stunning designs, and measurable results across industries.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          {/* Filters */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 48 }}>
            {cats.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: '9px 24px', borderRadius: 100, border: '2px solid',
                  borderColor: active === cat ? '#e8000d' : '#e0e0e0',
                  background: active === cat ? '#e8000d' : 'white',
                  color: active === cat ? 'white' : '#555',
                  fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.78rem',
                  letterSpacing: '0.04em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
                }}
              >{cat}</button>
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
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="portfolio-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <img src={p.img} alt={p.title} loading="lazy" />
                  <div className="portfolio-overlay">
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ background: 'rgba(232,0,13,0.7)', color: 'white', padding: '3px 10px', borderRadius: 100, fontSize: '0.65rem', fontFamily: 'Montserrat', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{t}</span>
                      ))}
                    </div>
                    <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.1rem', color: 'white', marginBottom: 16 }}>{p.title}</h3>
                    <Link to="/caselets" className="portfolio-view-btn">
                      View Project <ExternalLink size={14} />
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
              Let's Create Your Success Story
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Join 500+ brands that trusted Fabulous Media with their growth.</p>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>
              Apply for Invite <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
