import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, TrendingUp, Sparkles, User, Star, ArrowLeft } from 'lucide-react'

const caseletsData = {
  'eden-ias': {
    name: 'Eden IAS',
    industry: 'Education',
    metric: '+340% Enquiries',
    metricLabel: 'Lead Conversion Increase',
    heroImg: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80',
    desc: 'Complete digital transformation for one of India\'s top IAS coaching institutes, taking them from brick-and-mortar marketing to a unified multi-channel enrollment funnel.',
    challenge: 'Eden IAS relied heavily on local newspapers, flyers, and legacy physical centers to acquire students. With changing trends, physical footfalls dropped by 40% and student acquisition costs (CAC) reached unsustainable peaks.',
    solution: 'We reconstructed their entire web presence with lightning-fast React funnels, deployed advanced semantic SEO clusters for competitive exam queries, and structured high-intent Google Ads targeting Delhi NCR and Tier-2 educational hubs.',
    results: [
      '+340% organic monthly leads generated',
      '55% reduction in student acquisition costs (CAC)',
      '18,000+ targeted downloads of curriculum guides'
    ],
    client: {
      name: 'Dr. S. K. Mishra',
      role: 'Director, Eden IAS',
      quote: 'Fabulous Media did not just run ads; they redesigned our entire admissions funnel. Our batches are full months in advance now.'
    }
  },
  'chanakya-ias': {
    name: 'Chanakya IAS Academy',
    industry: 'Education',
    metric: '+280% Admissions',
    metricLabel: 'Total Digital Enrolments',
    heroImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
    desc: 'Bespoke performance marketing campaign that synchronized national social campaigns with localized center admissions, scaling conversions across 15+ branches.',
    challenge: 'With multiple franchise centers across India, branding was fragmented. Center owners were running separate uncoordinated local ad campaigns, leading to brand decay and ad spend overlap.',
    solution: 'We centralized their paid search and Meta campaigns, established standardized regional landing pages with tracking, and deployed automated drip CRM funnels to warm up cold student inquiries.',
    results: [
      '3x increase in admissions across all 15 centers',
      'Unified tracking from first click to classroom seat',
      'Over 4.5 Million organic impressions across student portals'
    ],
    client: {
      name: 'A. K. Sen',
      role: 'Vice President, Chanakya IAS',
      quote: 'We now have perfect visibility into which campaigns are driving seat bookings. Their invite-only team feels like an in-house partner.'
    }
  },
  'derma-miracle': {
    name: 'Derma Miracle',
    industry: 'Dermatology',
    metric: '+180% Sales',
    metricLabel: 'Online Clinic Booking Value',
    heroImg: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
    desc: 'D2C brand positioning, premium clinic landing page builds, and local search command for a leading skin and hair transplant clinic network.',
    challenge: 'Despite having premium dermatologists, the clinic struggled to get bookings for high-ticket hair transplants and skin treatments against discount clinics.',
    solution: 'We re-positioned the brand as an ultra-premium aesthetic clinic. We developed stunning, clean, responsive landing pages, launched micro-influencer reviews showing actual result videos, and dominated local map searches.',
    results: [
      '+180% surge in high-value hair transplant consultations',
      '#1 ranking on Google Maps for premium aesthetic search keys',
      '4.9 Star average Google rating maintained across 800+ reviews'
    ],
    client: {
      name: 'Dr. Navnit Haror',
      role: 'Chief Aesthetic Surgeon',
      quote: 'Fabulous Media positioned us as the clear premium option in the market. The quality of clients reaching us has scaled incredibly.'
    }
  },
  'jewelsify': {
    name: 'Jewelsify',
    industry: 'Jewellery',
    metric: '+290% Traffic',
    metricLabel: 'Monthly Active Jewel buyers',
    heroImg: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80',
    desc: 'Scaling a boutique jewellery brand to national prominence using visual storytelling, influencer syndications, and premium e-commerce catalogs.',
    challenge: 'Jewelsify had beautiful hand-crafted inventory but struggled to compete with massive corporate jewellery retailers who had larger ad budgets.',
    solution: 'We designed a gorgeous, luxury-focused Instagram grid layout, matched them with top micro-influencers for wedding season lookbooks, and launched hyper-targeted Facebook campaigns focusing on luxury lifestyle buyers.',
    results: [
      '2.9x organic traffic growth in 90 days',
      '₹1.2Cr in directly traceable digital sales generated',
      'Viral reach of 2.5M+ on wedding season reel campaigns'
    ],
    client: {
      name: 'Siddharth Agrawal',
      role: 'Founder, Jewelsify',
      quote: 'Their creative assets are breathtaking. They understood our brand luxury aesthetic perfectly and translated it into real checkout sales.'
    }
  },
  'ipltech': {
    name: 'IPLTech Electric',
    industry: 'Automobile',
    metric: '+220% Revenue',
    metricLabel: 'Traceable Commercial Leads',
    heroImg: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80',
    desc: 'Full-scale launching and strategic digital campaign for India\'s pioneer heavy electric vehicle brand, capturing corporate and institutional B2B pipelines.',
    challenge: 'Electric commercial trucks were a completely new category in India. Traditional logistics and construction fleets were skeptical of electric heavy-duty vehicles.',
    solution: 'We designed detailed interactive ROI calculators showing fuel savings over 5 years, launched educational LinkedIn content targeted at logistics CEOs, and structured highly specific B2B enquiry campaigns.',
    results: [
      '₹80Cr+ worth of institutional purchase enquiries generated',
      '220% growth in direct corporate sales pipelines',
      'Key features in top commercial automobile media portals'
    ],
    client: {
      name: 'Subhashish Das',
      role: 'Director of Marketing, IPLTech',
      quote: 'Educating fleet owners on EV was a complex challenge. Fabulous Media designed an ROI-focused campaign that blew our targets out of the water.'
    }
  },
  'wellpro': {
    name: 'Wellpro',
    industry: 'Health & Wellness',
    metric: '+410% Followers',
    metricLabel: 'Organic Platform Engagement',
    heroImg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    desc: 'Cultivating a highly active social community around wellness, clean nutrition, and daily functional health tracking.',
    challenge: 'Wellpro was lost in a sea of generic generic fitness and supplement brands, suffering from low brand recall and near-zero social organic engagement.',
    solution: 'We established an educational-first video strategy, producing clean motion infographics explaining nutrition science, and supported it with active user transformation stories.',
    results: [
      '+410% organic follower acquisition in under 6 months',
      'Average post engagement rate scaled to an elite 7.2%',
      '30% organic increase in online supplement shop referrals'
    ],
    client: {
      name: 'Megha Gupta',
      role: 'Founder, Wellpro',
      quote: 'They turned our social media from a boring product board into a premium wellness community. Our product sales followed naturally.'
    }
  },
  'deepak-bajaj': {
    name: 'Deepak Bajaj',
    industry: 'Life Coach',
    metric: '+500% Reach',
    metricLabel: 'Masterclass Ticket Signups',
    heroImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=1200&q=80',
    desc: 'Scaling a personal brand to elite authority, designing high-converting masterclass funnels, and managing global media reputation.',
    challenge: 'Despite being a world-class life coach and author, online ticket sales for Deepak Bajaj\'s premium masterclasses were low due to clunky, generic landing pages.',
    solution: 'We built a high-end, responsive personal brand hub with integrated video testimonials, launched automated retargeting funnels on YouTube and Facebook, and placed regular PR features in national media.',
    results: [
      '5x surge in high-ticket masterclass signups',
      'Over 200,000 active subscribers added across digital channels',
      'Full-page features in major national publications'
    ],
    client: {
      name: 'Deepak Bajaj',
      role: 'Author & Elite Life Coach',
      quote: 'Fabulous Media understands the business of personal branding. They took my offline credibility and built an online empire.'
    }
  },
  'gyan-vihar': {
    name: 'Gyan Vihar University',
    industry: 'Education',
    metric: '+260% Admissions',
    metricLabel: 'Verified Admission Inquiries',
    heroImg: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&q=80',
    desc: 'Digital campus expansion strategy driving admissions across diverse undergraduate and postgraduate programs.',
    challenge: 'Gyan Vihar wanted to attract students nationally rather than relying only on local state candidates, requiring a strong, trustworthy digital reputation.',
    solution: 'We set up virtual campus tour microsites, structured multi-lingual educational ad campaigns, and automated WhatsApp inquiry triggers for immediate support.',
    results: [
      '2.6x increase in verified student enrollments',
      'Inquiries acquired from 18+ different Indian states',
      '1.2M+ views on virtual campus highlight reels'
    ],
    client: {
      name: 'Dr. Sudhanshu',
      role: 'Registrar, Gyan Vihar University',
      quote: 'Their virtual tours and digital counsel systems revolutionized how out-of-state students view our campus. Incredible execution.'
    }
  },
  'olive': {
    name: 'Olive Serviced Apartments',
    industry: 'Business',
    metric: '+195% Bookings',
    metricLabel: 'Direct Online Occupancy',
    heroImg: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
    desc: 'Direct booking strategy, high-speed UI reservation system, and premium local ads for a luxury serviced apartment chain.',
    challenge: 'Olive Serviced Apartments was losing 20-30% of its booking revenue to OTA commissions (like Booking.com and Airbnb) and wanted direct customer relationships.',
    solution: 'We built a high-speed direct booking engine with seamless UI, launched localized Google Search ads targeting corporate business travelers, and structured VIP loyalty emails.',
    results: [
      '+195% rise in direct, non-OTA bookings',
      'Over ₹45 Lakhs saved in OTA platform fees in year one',
      '84% occupancy rate maintained across all luxury flats'
    ],
    client: {
      name: 'Gaurav Kumar',
      role: 'Chief Operations Officer',
      quote: 'Fabulous Media delivered exactly what we wanted: independence from OTAs. Our profit margins scaled immediately after launch.'
    }
  }
}

const defaultCaselet = {
  name: 'Elite Growth Brand',
  industry: 'Core Industry',
  metric: '+240% Growth',
  metricLabel: 'Traceable Business Outcomes',
  heroImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
  desc: 'Bespoke strategic deployment, brand positioning, and performance marketing by Fabulous Media.',
  challenge: 'The client faced fragmented digital presence, low conversions, and high customer acquisition costs due to generic, legacy templated marketing tactics.',
  solution: 'We audited their unit economics, deployed high-end, responsive custom assets, and launched integrated paid and organic campaigns targeting elite buyer groups.',
  results: [
    '2.4x traceable conversion rates in 90 days',
    'Substantial reduction in cost-per-acquisition (CPA)',
    'Flawless modern responsive brand positioning established'
  ],
  client: {
    name: 'Managing Partner',
    role: 'Growth Client',
    quote: 'Fabulous Media completely re-engineered our digital framework. Our business turnovers scaled at speed.'
  }
}

export default function CaseletDetail() {
  const { slug } = useParams()
  const data = caseletsData[slug] || defaultCaselet

  return (
    <div>
      {/* Dynamic Page Hero */}
      <section
        style={{
          position: 'relative',
          padding: '120px 0 80px',
          background: `linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.92)), url(${data.heroImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          overflow: 'hidden'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Link
            to="/caselets"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.8rem',
              color: 'var(--color-red)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: 24,
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
          >
            <ArrowLeft size={14} /> Back to Caselets
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ background: 'var(--color-red)', color: 'white', padding: '4px 12px', borderRadius: 100, fontSize: '0.65rem', fontFamily: 'Montserrat', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {data.industry}
            </span>
            <h1 className="section-title section-title-white text-xl" style={{ marginTop: 12 }}>
              {data.name}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', maxWidth: 680, marginTop: 16, lineHeight: 1.7 }}>
              {data.desc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main breakdown */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.4fr', gap: 64, alignItems: 'start' }}>
            
            {/* Left Column: Challenge & Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 40 }}
            >
              <div>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.5rem', marginBottom: 16, borderLeft: '4px solid var(--color-red)', paddingLeft: 16 }}>
                  The <span>Challenge</span>
                </h2>
                <p style={{ color: '#444', lineHeight: 1.8, fontSize: '0.96rem' }}>
                  {data.challenge}
                </p>
              </div>

              <div>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.5rem', marginBottom: 16, borderLeft: '4px solid var(--color-red)', paddingLeft: 16 }}>
                  Our <span>Strategic Solution</span>
                </h2>
                <p style={{ color: '#444', lineHeight: 1.8, fontSize: '0.96rem' }}>
                  {data.solution}
                </p>
              </div>

              {/* Testimonial block */}
              <div
                style={{
                  background: 'var(--color-off-white)',
                  padding: 36,
                  borderRadius: 16,
                  position: 'relative',
                  borderLeft: '4px solid var(--color-red)'
                }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="var(--color-yellow)" color="var(--color-yellow)" />)}
                </div>
                <p style={{ fontStyle: 'italic', color: '#333', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: 24 }}>
                  "{data.client.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(232,0,13,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-red)' }}>
                    <User size={18} />
                  </div>
                  <div>
                    <h5 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.88rem' }}>{data.client.name}</h5>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-red)', fontWeight: 600 }}>{data.client.role}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Key Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ background: '#fafafa', border: '1px solid #e0e0e0', padding: 40, borderRadius: 20 }}
            >
              <div style={{ textAlign: 'center', marginBottom: 32, paddingBottom: 24, borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ fontSize: '0.72rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {data.metricLabel}
                </span>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2.5rem', color: 'var(--color-red)', marginTop: 4 }}>
                  {data.metric}
                </div>
              </div>

              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.05rem', marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Outcome Details
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
                {data.results.map((res, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'start', gap: 12 }}>
                    <CheckCircle size={18} color="var(--color-red)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#222', lineHeight: 1.45 }}>{res}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                Apply For Similar Results <ArrowRight size={16} />
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section-pad" style={{ textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', color: 'white', marginBottom: 16 }}>
            Ready to Take Your Brand to the Elite Level?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: 600, margin: '0 auto 36px', lineHeight: 1.7 }}>
            We only onboard 3 new partners each month to maintain our high performance standards. Apply for an invite now.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <Link to="/contact" className="btn" style={{ background: 'white', color: '#e8000d', fontWeight: 800 }}>Apply for Invite <ArrowRight size={16} /></Link>
            <Link to="/portfolio" className="btn btn-outline-white">View Our Work</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
