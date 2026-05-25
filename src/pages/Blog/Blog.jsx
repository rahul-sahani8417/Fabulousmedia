import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, User } from 'lucide-react'

const posts = [
  { id: 1, title: '10 SEO Strategies That Actually Drive Revenue in 2025', cat: 'SEO', date: 'May 18, 2025', author: 'Rahul Mishra', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80', read: '7 min read' },
  { id: 2, title: 'Why CRO is the Highest ROI Marketing Activity You\'re Ignoring', cat: 'CRO', date: 'May 12, 2025', author: 'Priya Singh', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', read: '5 min read' },
  { id: 3, title: 'Social Media Marketing in 2025: What\'s Actually Working', cat: 'Social Media', date: 'May 5, 2025', author: 'Arjun Kapoor', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80', read: '8 min read' },
  { id: 4, title: 'The Complete Guide to B2B Digital Marketing in India', cat: 'B2B', date: 'Apr 28, 2025', author: 'Sneha Gupta', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80', read: '10 min read' },
  { id: 5, title: 'How AI is Changing Paid Advertising — and What You Should Do', cat: 'PPC', date: 'Apr 20, 2025', author: 'Rahul Mishra', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80', read: '6 min read' },
  { id: 6, title: 'Building a Personal Brand: Lessons from India\'s Top Coaches', cat: 'Branding', date: 'Apr 14, 2025', author: 'Priya Singh', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80', read: '9 min read' },
]

export default function Blog() {
  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label" style={{ color: '#e8000d' }}>Insights & Ideas</div>
            <h1 className="section-title section-title-white text-xl">
              The Growth <span>Blog</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 520, marginTop: 16, lineHeight: 1.75 }}>
              Expert insights, actionable strategies, and industry trends from India's leading digital growth agency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured post */}
      <section style={{ background: '#f8f8f8', padding: '60px 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}
          >
            <img src={posts[0].img} alt={posts[0].title} style={{ width: '100%', height: 360, objectFit: 'cover' }} />
            <div style={{ padding: '40px 48px 40px 0' }}>
              <span style={{ background: '#e8000d', color: 'white', padding: '4px 12px', borderRadius: 100, fontSize: '0.7rem', fontFamily: 'Montserrat', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{posts[0].cat}</span>
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', margin: '16px 0', lineHeight: 1.3 }}>{posts[0].title}</h2>
              <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#888' }}><User size={14} /> {posts[0].author}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#888' }}><Clock size={14} /> {posts[0].read}</span>
              </div>
              <Link to="/blog/seo-strategies-2025" className="btn btn-red">Read Article <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28 }}>
            {posts.slice(1).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', border: '1px solid #f0f0f0', transition: 'all 0.3s' }}
                whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(0,0,0,0.12)' }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                  <img src={post.img} alt={post.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                  <span style={{ position: 'absolute', top: 14, left: 14, background: '#e8000d', color: 'white', padding: '4px 12px', borderRadius: 100, fontSize: '0.65rem', fontFamily: 'Montserrat', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{post.cat}</span>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.95rem', marginBottom: 12, lineHeight: 1.4 }}>{post.title}</h3>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.76rem', color: '#999' }}><User size={12} /> {post.author}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.76rem', color: '#999' }}><Clock size={12} /> {post.read}</span>
                  </div>
                  <Link to="#" style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Montserrat', fontWeight: 700, fontSize: '0.75rem', color: '#e8000d', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Read More <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
