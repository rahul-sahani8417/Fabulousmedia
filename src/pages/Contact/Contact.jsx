import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, HelpCircle, Send } from 'lucide-react'

const faqItems = [
  { q: 'Who qualifies for your Invite-Only growth campaigns?', a: 'We focus on established companies and high-potential scaleups with a minimum monthly marketing budget of ₹1.5 Lakhs (or $2,000 USD). This ensures we can dedicate senior strategic and creative talent to your account.' },
  { q: 'What is your typical onboarding timeline?', a: 'Once approved, we conduct a deep-dive 2-week strategy phase. Implementation and campaign launches typically begin within 3 to 4 weeks of signing.' },
  { q: 'Do you offer custom pricing models?', a: 'Yes. Our models combine a base management fee with a performance-based incentive aligned directly with your revenue target or CPA benchmarks.' },
  { q: 'Can we schedule an in-person meeting?', a: 'Absolutely. We love hosting clients at our corporate offices in Delhi NCR or our US liaison office. Virtual deep-dives are also scheduled weekly.' }
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '500000',
    message: '',
    service: 'Revenue Marketing'
  })
  const [submitted, setSubmitted] = useState(false)
  const [activeFaq, setActiveFaq] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate API call
    setSubmitted(true)
  }

  return (
    <div>
      {/* Hero section */}
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label" style={{ color: '#e8000d' }}>Apply for Membership</div>
            <h1 className="section-title section-title-white text-xl">
              Let's Scale <span>Your Business</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', maxWidth: 540, marginTop: 16, lineHeight: 1.75 }}>
              Fabulous Media is an invite-only performance and creative powerhouse. Fill out our briefing form to check your brand's eligibility.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 64, alignItems: 'start' }}>
            
            {/* Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.8rem', marginBottom: 12 }}>
                Corporate <span>Headquarters</span>
              </h2>
              <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: 36, lineHeight: 1.7 }}>
                Direct access to our strategic leadership. Get in touch with our partnerships office today.
              </p>

              {/* Contact details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 48 }}>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div className="icon-box" style={{ width: 44, height: 44 }}><MapPin size={20} /></div>
                  <div>
                    <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.9rem', marginBottom: 4 }}>Main Office (India)</h4>
                    <p style={{ color: '#555', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      Tower B, DLF Cyber City,<br />Phase III, Gurugram, Haryana - 122002
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  <div className="icon-box" style={{ width: 44, height: 44 }}><MapPin size={20} /></div>
                  <div>
                    <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.9rem', marginBottom: 4 }}>US Liaison Office</h4>
                    <p style={{ color: '#555', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      100 Church St, Suite 800,<br />Manhattan, New York, NY 10007
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  <div className="icon-box" style={{ width: 44, height: 44 }}><Mail size={20} /></div>
                  <div>
                    <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.9rem', marginBottom: 4 }}>Email Us</h4>
                    <p style={{ color: '#555', fontSize: '0.85rem' }}>
                      partners@fabulousmedia.in<br />
                      careers@fabulousmedia.in
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16 }}>
                  <div className="icon-box" style={{ width: 44, height: 44 }}><Phone size={20} /></div>
                  <div>
                    <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.9rem', marginBottom: 4 }}>Direct Call</h4>
                    <p style={{ color: '#555', fontSize: '0.85rem' }}>
                      +91 999 900 8251<br />
                      +91 124 456 7890
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust block */}
              <div style={{ padding: 24, background: '#f8f8f8', borderRadius: 16, borderLeft: '3px solid #e8000d' }}>
                <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '0.85rem', color: '#111', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.05em' }}>
                  🔒 Secure Partnerships
                </h4>
                <p style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.6 }}>
                  We respect your privacy. All information shared is fully confidential and subject to automatic mutual NDA upon submission.
                </p>
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ background: 'white', border: '1px solid #e0e0e0', padding: 48, borderRadius: 20, boxShadow: '0 20px 50px rgba(0,0,0,0.06)' }}
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.3rem', marginBottom: 6 }}>
                      Membership Briefing
                    </h3>
                    <p style={{ color: '#777', fontSize: '0.82rem', marginBottom: 32 }}>
                      Provide your business coordinates to begin.
                    </p>

                    {/* Inputs */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="corporate@company.com"
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Company Name</label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. Acme Corp"
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Core Service Needed</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none', background: 'white' }}
                        >
                          <option value="Revenue Marketing">Revenue Marketing & CRO</option>
                          <option value="UX Design">UX & Interactive Design</option>
                          <option value="Full Suite">Full Suite Growth Pack</option>
                          <option value="SEO/PPC Hub">Search Hub & PPC</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Annual Marketing Budget</label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none', background: 'white' }}
                        >
                          <option value="500000">Below ₹5 Lakhs</option>
                          <option value="2000000">₹5 Lakhs - ₹20 Lakhs</option>
                          <option value="5000000">₹20 Lakhs - ₹50 Lakhs</option>
                          <option value="10000000">₹50 Lakhs+</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ marginBottom: 32 }}>
                      <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Montserrat', textTransform: 'uppercase', color: '#333', marginBottom: 8 }}>Project Description / Goals</label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your product, your current turnovers, and growth goals..."
                        style={{ width: '100%', padding: '12px 16px', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.85rem', outline: 'none', resize: 'vertical' }}
                      />
                    </div>

                    <button type="submit" className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                      Apply for Invite <Send size={15} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ textAlign: 'center', padding: '24px 0' }}
                  >
                    <div style={{ width: 72, height: 72, background: 'rgba(232,0,13,0.1)', border: '2px solid #e8000d', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', color: '#e8000d', marginBottom: 24 }}>
                      <CheckCircle size={36} />
                    </div>
                    <h3 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.4rem', marginBottom: 12 }}>
                      Application Received
                    </h3>
                    <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 24 }}>
                      Thank you, <strong>{formData.name}</strong>. Your profile for <strong>{formData.company}</strong> has been received by our partner admissions team. We review files within 24 hours.
                    </p>
                    <div style={{ background: '#fcfcfc', border: '1px dashed #e0e0e0', padding: 16, borderRadius: 8, fontSize: '0.82rem', color: '#777', marginBottom: 32 }}>
                      A secure workspace link & NDAs have been sent to <strong>{formData.email}</strong>.
                    </div>
                    <button onClick={() => setSubmitted(false)} className="btn btn-outline-red">
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="section-pad bg-off-white">
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Admissions FAQ</div>
            <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqItems.map((item, i) => {
              const active = activeFaq === i
              return (
                <div
                  key={i}
                  style={{
                    background: 'white',
                    borderRadius: 12,
                    border: active ? '1.5px solid #e8000d' : '1px solid #e0e0e0',
                    overflow: 'hidden',
                    transition: 'all 0.3s'
                  }}
                >
                  <button
                    onClick={() => setActiveFaq(active ? null : i)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      display: 'flex',
                      justifyContent: 'between',
                      alignItems: 'center',
                      textAlign: 'left',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      fontFamily: 'Montserrat',
                      color: active ? '#e8000d' : '#111',
                      gap: 16
                    }}
                  >
                    <span style={{ flexGrow: 1 }}>{item.q}</span>
                    <HelpCircle size={18} style={{ flexShrink: 0, opacity: active ? 1 : 0.4 }} />
                  </button>
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '0 24px 20px', color: '#555', fontSize: '0.86rem', lineHeight: 1.7, borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
