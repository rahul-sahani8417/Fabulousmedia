import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, ArrowRight, Grid, Zap, Shield, HelpCircle, Compass } from 'lucide-react'

export default function PlaceholderPage({ title, subtitle, bg = 'light' }) {
  const isDark = bg === 'dark'

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: isDark
          ? 'linear-gradient(135deg, #0a0a0a 0%, #111 60%, #1f0002 100%)'
          : 'linear-gradient(135deg, #fff 0%, #f9f9f9 60%, #fff 100%)',
        color: isDark ? '#fff' : '#000',
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 0',
      }}
    >
      {/* Decorative Floating Blobs */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.05, 1],
          opacity: isDark ? [0.15, 0.25, 0.15] : [0.03, 0.07, 0.03],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '10%',
          right: '15%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--color-red) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.1, 1],
          opacity: isDark ? [0.1, 0.18, 0.1] : [0.02, 0.05, 0.02],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--color-red-dark) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: isDark ? 'rgba(232,0,13,0.15)' : 'rgba(232,0,13,0.06)',
              border: `1.5px solid ${isDark ? 'rgba(232,0,13,0.3)' : 'rgba(232,0,13,0.15)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 32px',
              color: 'var(--color-red)',
              boxShadow: isDark ? '0 8px 32px rgba(232,0,13,0.2)' : 'none',
            }}
          >
            <Compass className="animate-spin-slow" size={36} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            style={{
              fontFamily: 'Montserrat',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              lineHeight: 1.15,
              marginBottom: 16,
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
              color: isDark ? 'rgba(255,255,255,0.7)' : 'var(--color-gray-600)',
              fontWeight: 500,
              marginBottom: 24,
            }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              height: 2,
              background: 'linear-gradient(90deg, transparent, var(--color-red), transparent)',
              width: 120,
              margin: '0 auto 36px',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              fontSize: '0.9rem',
              color: isDark ? 'rgba(255,255,255,0.55)' : 'var(--color-gray-400)',
              lineHeight: 1.7,
              marginBottom: 40,
            }}
          >
            We are currently crafting this page to match our elite standard of visual and technical excellence. At Fabulous Media, we focus on high-conversion design and cutting-edge interactive details.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/" className="btn btn-red">
              <ArrowLeft size={16} /> Return to Home
            </Link>
            <Link to="/contact" className={isDark ? 'btn btn-outline-white' : 'btn btn-black'}>
              Get In Touch <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
