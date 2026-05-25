import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, TrendingUp, Search, Share2, Target, FileText,
  Globe, Zap, Award, Users, Star, CheckCircle, Play, ChevronLeft, ChevronRight,
  BarChart2, Monitor, Mail, MessageSquare
} from 'lucide-react'
import './Home.css'

// ── Animation Helpers ─────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

function AnimSection({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

// ── Animated Counter ──────────────────────────────────────────────────────────
function Counter({ to, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// ── Services Data ─────────────────────────────────────────────────────────────
const services = [
  { icon: <Search size={28} />, title: 'SEO & Organic Growth', desc: 'Dominate search rankings with data-driven SEO strategies that drive compounding organic traffic and leads.', to: '/services/seo', tag: 'Most Popular' },
  { icon: <Share2 size={28} />, title: 'Social Media Marketing', desc: 'Build a powerful social presence that converts followers into brand advocates and customers.', to: '/services/social-media-marketing', tag: null },
  { icon: <Target size={28} />, title: 'PPC & Paid Ads', desc: 'Maximise ROI with precision-targeted paid campaigns across Google, Meta, and LinkedIn.', to: '/services/ppc-paid-ads', tag: null },
  { icon: <FileText size={28} />, title: 'Content Marketing', desc: 'Tell your brand story through compelling content that educates, engages, and converts.', to: '/services/content-marketing', tag: null },
  { icon: <BarChart2 size={28} />, title: 'Conversion Rate Optimization', desc: 'Turn your existing traffic into revenue with scientific CRO frameworks and A/B testing.', to: '/revenue-marketing-cro', tag: 'High Impact' },
  { icon: <Monitor size={28} />, title: 'Website Design & UX', desc: 'Premium, high-converting websites that combine beautiful design with seamless user experience.', to: '/ux-interactive', tag: null },
  { icon: <Mail size={28} />, title: 'Email Marketing', desc: 'Nurture leads and retain customers with personalised, automated email campaigns that drive revenue.', to: '/revenue/email-marketing', tag: null },
  { icon: <Globe size={28} />, title: 'Online Reputation Management', desc: 'Protect and enhance your brand image across all digital touchpoints.', to: '/services/orm', tag: null },
]

// ── Portfolio Data ────────────────────────────────────────────────────────────
const portfolioItems = [
  { id: 1, title: 'Eden IAS — Education', cat: 'Education', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80', result: '+340% Leads', to: '/caselets/eden-ias' },
  { id: 2, title: 'IPLTech Electric', cat: 'Automobile', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80', result: '+220% Revenue', to: '/caselets/ipltech' },
  { id: 3, title: 'Derma Miracle', cat: 'Healthcare', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', result: '+180% Sales', to: '/caselets/derma-miracle' },
  { id: 4, title: 'Jewelsify', cat: 'Jewellery', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80', result: '+290% Traffic', to: '/caselets/jewelsify' },
  { id: 5, title: 'Wellpro Health', cat: 'Wellness', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', result: '+410% Followers', to: '/caselets/wellpro' },
  { id: 6, title: 'Gyan Vihar University', cat: 'Education', img: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&q=80', result: '+260% Admissions', to: '/caselets/gyan-vihar' },
]

const portfolioCats = ['All', 'Education', 'Automobile', 'Healthcare', 'Jewellery', 'Wellness']

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Rajiv Sharma', role: 'CEO, Eden IAS', text: 'Fabulous Media transformed our digital presence completely. Within 6 months, our student enquiries tripled. They are not just an agency — they are true growth partners.', rating: 5, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80' },
  { name: 'Priya Mehta', role: 'Founder, Derma Miracle', text: 'The ROI we have achieved working with Fabulous Media is phenomenal. They understand the nuances of healthcare marketing like no other agency.', rating: 5, img: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e1?w=80&q=80' },
  { name: 'Ankit Jain', role: 'Director, Jewelsify', text: 'Our brand visibility and online sales have skyrocketed since we partnered with Fabulous Media. Truly an invite-only experience that delivers invite-only results.', rating: 5, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80' },
  { name: 'Sunita Kapoor', role: 'CMO, Wellpro', text: 'Best decision we made was to go invite-only with Fabulous Media. Their strategy, execution, and reporting are all top tier.', rating: 5, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80' },
]

// ── Process Steps ──────────────────────────────────────────────────────────────
const process = [
  { num: '01', title: 'Discovery & Audit', desc: 'We deep-dive into your brand, competitors, and market to uncover hidden opportunities.' },
  { num: '02', title: 'Strategy Blueprint', desc: 'Custom growth strategy aligned with your business goals, budget, and timeline.' },
  { num: '03', title: 'Execution & Launch', desc: 'Precise, creative execution across all relevant channels by our specialist teams.' },
  { num: '04', title: 'Optimise & Scale', desc: 'Continuous data analysis, A/B testing, and scaling what works for compounding ROI.' },
]

// ─────────────────────────────────────────────────────────────────────────────
export default function Home() {
  const [activePortfolioCat, setActivePortfolioCat] = useState('All')
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const filteredPortfolio = activePortfolioCat === 'All'
    ? portfolioItems
    : portfolioItems.filter(p => p.cat === activePortfolioCat)

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx(i => (i + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="home">

      {/* ══ HERO ═══════════════════════════════════════════════════════════════ */}
      <section className="hero" aria-label="Hero" style={{ height: '100vh', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
        {/* YouTube Video Background */}
        <div className="hero-video-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
          <iframe
            className="hero-video-bg"
            src="https://www.youtube.com/embed/0MTPQ1IVMII?autoplay=1&mute=1&loop=1&playlist=0MTPQ1IVMII&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1"
            title="Hero Background Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '100vw',
              height: '56.25vw', /* 16:9 aspect ratio */
              minHeight: '100vh',
              minWidth: '177.77vh', /* 16:9 aspect ratio */
              transform: 'translate(-50%, -50%)',
              border: 'none'
            }}
          />
          {/* Dark Overlay */}
          <div
            className="hero-video-overlay"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.45)',
              zIndex: 1
            }}
          />
        </div>

        <div className="container hero-inner" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div className="hero-content hero-content-right" style={{ maxWidth: '650px', textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '20px' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
              <span className="hero-badge" style={{ background: 'rgba(232, 0, 13, 0.2)', border: '1px solid rgba(232, 0, 13, 0.5)', color: '#ff4d57', fontFamily: 'Montserrat', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.75rem', padding: '6px 14px', borderRadius: '100px' }}>
                With A Proven Track Record Since 2008
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              style={{ fontSize: '1.25rem', color: '#ffffff', fontFamily: 'Montserrat', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}
            >
              Top Digital Marketing Agency
            </motion.h2>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#ffffff', fontFamily: 'Montserrat', margin: 0 }}
            >
              360° Marketing <br />That Drives <span className="hero-title-red" style={{ color: '#e8000d' }}>ROI®</span> <br />Since 2008
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.7, maxWidth: '520px', margin: 0 }}
            >
              Fabulous Media has been empowering brands across India and abroad to achieve sustainable growth through intelligent marketing, creative storytelling, and measurable results.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{ display: 'flex', gap: '16px', marginTop: '10px' }}
            >
              <Link to="/contact" className="btn btn-red hero-cta-primary">
                Apply for Invite <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn btn-outline-white">
                View Our Work
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div className="hero-scroll-dot" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </motion.div>
      </section>

      {/* ══ STATS ══════════════════════════════════════════════════════════════ */}
      <section className="stats-section section-pad-sm" aria-label="Agency statistics">
        <div className="container">
          <AnimSection className="stats-grid">
            {[
              { val: 500, suffix: '+', label: 'Brands Grown' },
              { val: 12, suffix: '+', label: 'Years Excellence' },
              { val: 98, suffix: '%', label: 'Client Retention' },
              { val: 200, suffix: 'Cr+', label: 'Revenue Generated' },
              { val: 50, suffix: '+', label: 'Expert Team Members' },
              { val: 15, suffix: '+', label: 'Industry Awards' },
            ].map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="stat-item">
                <div className="stat-number">
                  <Counter to={s.val} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            ))}
          </AnimSection>
        </div>
      </section>

      {/* ══ ABOUT STRIP ════════════════════════════════════════════════════════ */}
      <section className="about-strip section-pad" aria-label="About Fabulous Media">
        <div className="container about-strip-inner">
          <AnimSection className="about-strip-content">
            <motion.div variants={fadeUp} className="section-label">Who We Are</motion.div>
            <motion.h2 variants={fadeUp} className="section-title about-strip-title">
              India's Most Exclusive<br />
              <span>Digital Growth Agency</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="about-strip-text">
              We are not for everyone — and that's by design. Fabulous Media operates on an invite-only model, ensuring each client receives our undivided expertise, strategy, and execution. We're obsessed with one thing: growing your business revenue.
            </motion.p>
            <motion.p variants={fadeUp} className="about-strip-text">
              With offices in Gurgaon, Delhi, Mumbai, Jaipur, Bangalore, and the USA, we bring global thinking with hyperlocal execution.
            </motion.p>
            <motion.div variants={fadeUp} className="about-strip-ctas">
              <Link to="/about" className="btn btn-red">Discover Our Story <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn-outline-red">Request Invite</Link>
            </motion.div>
          </AnimSection>

          <motion.div
            className="about-strip-visual"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-img-stack">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80" alt="Agency team" className="about-img-main" />
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80" alt="Strategy session" className="about-img-secondary" />
              <div className="about-badge-float">
                <Award size={24} />
                <span>Award Winning Agency</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ SERVICES ═══════════════════════════════════════════════════════════ */}
      <section className="services-section section-pad bg-off-white" aria-label="Our services">
        <div className="container">
          <AnimSection>
            <motion.div variants={fadeUp} className="section-label">What We Do</motion.div>
            <motion.h2 variants={fadeUp} className="section-title services-title">
              Full-Stack Digital <span>Growth Services</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="services-subtitle">
              Every service is strategically designed to deliver measurable business outcomes — not vanity metrics.
            </motion.p>
          </AnimSection>

          <div className="services-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -8 }}
              >
                {s.tag && <span className="service-tag">{s.tag}</span>}
                <div className="icon-box service-icon-box">{s.icon}</div>
                <h3 className="service-card-title">{s.title}</h3>
                <p className="service-card-desc">{s.desc}</p>
                <Link to={s.to} className="service-card-link">
                  Learn More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="services-cta">
            <Link to="/digital-service-hub" className="btn btn-red">
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ PORTFOLIO ══════════════════════════════════════════════════════════ */}
      <section className="portfolio-section section-pad" aria-label="Portfolio">
        <div className="container">
          <AnimSection>
            <motion.div variants={fadeUp} className="section-label">Our Work</motion.div>
            <motion.h2 variants={fadeUp} className="section-title">
              Brands We've <span>Transformed</span>
            </motion.h2>
          </AnimSection>

          {/* Filter tabs */}
          <div className="portfolio-filters">
            {portfolioCats.map(cat => (
              <button
                key={cat}
                className={`portfolio-filter-btn ${activePortfolioCat === cat ? 'active' : ''}`}
                onClick={() => setActivePortfolioCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePortfolioCat}
              className="portfolio-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredPortfolio.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="portfolio-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <img src={item.img} alt={item.title} loading="lazy" />
                  <div className="portfolio-overlay">
                    <span className="portfolio-cat-tag">{item.cat}</span>
                    <h3 className="portfolio-item-title">{item.title}</h3>
                    <div className="portfolio-result-badge">{item.result}</div>
                    <Link to={item.to} className="portfolio-view-btn">
                      View Case Study <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/portfolio" className="btn btn-outline-red">
              View Full Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ PROCESS ════════════════════════════════════════════════════════════ */}
      <section className="process-section section-pad bg-black" aria-label="Our process">
        <div className="container">
          <AnimSection>
            <motion.div variants={fadeUp} className="section-label" style={{ color: '#e8000d' }}>How We Work</motion.div>
            <motion.h2 variants={fadeUp} className="section-title section-title-white">
              Our <span>Growth Framework</span>
            </motion.h2>
          </AnimSection>

          <div className="process-grid">
            {process.map((step, i) => (
              <motion.div
                key={i}
                className="process-step-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="process-number">{step.num}</div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
                {i < process.length - 1 && <div className="process-connector" aria-hidden="true" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ═══════════════════════════════════════════════════════ */}
      <section className="testimonials-section section-pad bg-off-white" aria-label="Testimonials">
        <div className="container">
          <AnimSection>
            <motion.div variants={fadeUp} className="section-label">Client Love</motion.div>
            <motion.h2 variants={fadeUp} className="section-title">
              What Our Clients <span>Say</span>
            </motion.h2>
          </AnimSection>

          <div className="testimonials-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                className="testimonial-card"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonial-stars">
                  {Array.from({ length: testimonials[testimonialIdx].rating }).map((_, i) => (
                    <Star key={i} size={18} fill="#e8000d" color="#e8000d" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonials[testimonialIdx].text}"</p>
                <div className="testimonial-author">
                  <img src={testimonials[testimonialIdx].img} alt={testimonials[testimonialIdx].name} className="testimonial-avatar" />
                  <div>
                    <div className="testimonial-name">{testimonials[testimonialIdx].name}</div>
                    <div className="testimonial-role">{testimonials[testimonialIdx].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-controls">
              <button className="testimonial-btn" onClick={() => setTestimonialIdx(i => (i - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">
                <ChevronLeft size={20} />
              </button>
              <div className="testimonial-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`testimonial-dot ${i === testimonialIdx ? 'active' : ''}`}
                    onClick={() => setTestimonialIdx(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button className="testimonial-btn" onClick={() => setTestimonialIdx(i => (i + 1) % testimonials.length)} aria-label="Next testimonial">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA ════════════════════════════════════════════════════════════════ */}
      <section className="home-cta-section cta-section section-pad" aria-label="Call to action">
        <div className="container cta-inner">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">
              Ready to Multiply Your <br />Business Revenue?
            </h2>
            <p className="cta-subtitle">
              Apply for an invite and let's craft a growth strategy tailored exclusively for your brand.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn cta-btn-primary">
                Apply for Invite <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn cta-btn-secondary">
                See Proof of Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
