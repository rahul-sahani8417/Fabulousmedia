import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Target, Users, Award, Globe, Zap, CheckCircle } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const values = [
  { icon: <Target size={28} />, title: 'Results-Driven', desc: 'Every strategy, every campaign, every decision is anchored to measurable business outcomes.' },
  { icon: <Users size={28} />, title: 'Client-First', desc: 'Our invite-only model ensures each client gets our full strategic attention and resources.' },
  { icon: <Award size={28} />, title: 'Award-Winning', desc: '15+ industry awards recognising our creative excellence and performance marketing expertise.' },
  { icon: <Globe size={28} />, title: 'Global Reach', desc: 'Offices across India and the USA — we think globally, execute locally.' },
  { icon: <Zap size={28} />, title: 'Agile & Fast', desc: 'We move at the speed of business, adapting strategies in real-time to market changes.' },
  { icon: <CheckCircle size={28} />, title: 'Transparent', desc: 'Full-funnel reporting with no jargon — you always know exactly where your money is going.' },
]

const team = [
  { name: 'Rahul Mishra', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
  { name: 'Priya Singh', role: 'Head of Strategy', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e1?w=300&q=80' },
  { name: 'Arjun Kapoor', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
  { name: 'Sneha Gupta', role: 'Head of Performance', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80' },
]

export default function About() {
  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>Our Story</motion.div>
            <motion.h1 variants={fadeUp} className="section-title section-title-white text-xl" style={{ maxWidth: 700 }}>
              12+ Years of Driving Real <span>Business Growth</span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 560, marginTop: 16, lineHeight: 1.75 }}>
              We started with a simple belief: digital marketing should generate revenue, not just likes. Today, we are India's most sought-after invite-only growth agency.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-red">Get Started <ArrowRight size={16} /></Link>
              <Link to="/portfolio" className="btn btn-outline-white">Our Work</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80" alt="Fabulous Media team" style={{ borderRadius: 20, width: '100%', boxShadow: '0 24px 60px rgba(0,0,0,0.15)' }} />
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeUp} className="section-label">Our Mission</motion.div>
            <motion.h2 variants={fadeUp} className="section-title" style={{ fontSize: 'clamp(1.8rem,3vw,2.5rem)', marginBottom: 20 }}>
              Increased Turnovers,<br /><span>Not Just Followers</span>
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: '#555', lineHeight: 1.8, marginBottom: 16 }}>
              Fabulous Media was founded on the principle that great digital marketing must translate into real business growth. While other agencies chase vanity metrics, we chase revenue for our clients.
            </motion.p>
            <motion.p variants={fadeUp} style={{ color: '#555', lineHeight: 1.8, marginBottom: 32 }}>
              Our invite-only model is not a marketing gimmick — it's our commitment that every client we take on receives the full depth of our expertise, creativity, and technology. We only take on brands we know we can grow significantly.
            </motion.p>
            {['500+ Brands Grown', '₹200Cr+ Revenue Generated', '12+ Years of Excellence', '98% Client Retention Rate'].map(pt => (
              <motion.div key={pt} variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <CheckCircle size={18} color="#e8000d" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#111' }}>{pt}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-off-white">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
            <motion.div variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>Core Values</motion.div>
            <motion.h2 variants={fadeUp} className="section-title" style={{ fontSize: 'clamp(1.8rem,3vw,2.5rem)' }}>
              What Makes Us <span>Different</span>
            </motion.h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {values.map((v, i) => (
              <motion.div key={i} className="service-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className="icon-box service-icon-box" style={{ marginBottom: 20 }}>{v.icon}</div>
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1rem', marginBottom: 10 }}>{v.title}</h3>
                <p style={{ fontSize: '0.87rem', color: '#666', lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
            <motion.div variants={fadeUp} className="section-label" style={{ justifyContent: 'center' }}>The Team</motion.div>
            <motion.h2 variants={fadeUp} className="section-title" style={{ fontSize: 'clamp(1.8rem,3vw,2.5rem)' }}>
              Meet Our <span>Leaders</span>
            </motion.h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {team.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ textAlign: 'center', padding: 24, borderRadius: 16, background: '#f8f8f8' }}>
                <img src={m.img} alt={m.name} style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px', border: '3px solid #e8000d' }} />
                <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.95rem', marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: '0.82rem', color: '#e8000d', fontWeight: 600 }}>{m.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: 'white', marginBottom: 16 }}>
              Ready to Work With the Best?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 36 }}>Apply for an invite today and let's build something remarkable together.</p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>Apply for Invite <ArrowRight size={16} /></Link>
              <Link to="/portfolio" className="btn btn-outline-white">View Our Work</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
