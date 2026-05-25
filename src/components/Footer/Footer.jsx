import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import './Footer.css'

const FacebookIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedinIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const TwitterIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const YoutubeIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
)

const footerLinks = {
  services: [
    { label: 'SEO Services', to: '/services/seo' },
    { label: 'Social Media Marketing', to: '/services/social-media-marketing' },
    { label: 'PPC & Paid Ads', to: '/services/ppc-paid-ads' },
    { label: 'Content Marketing', to: '/services/content-marketing' },
    { label: 'Email Marketing', to: '/revenue/email-marketing' },
    { label: 'Landing Pages & Funnels', to: '/revenue/landing-pages' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Blog', to: '/blog' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Industries & Caselets', to: '/caselets' },
  ],
  solutions: [
    { label: 'Digital Service Hub', to: '/digital-service-hub' },
    { label: 'Revenue Marketing & CRO', to: '/revenue-marketing-cro' },
    { label: 'UX & Interactive', to: '/ux-interactive' },
    { label: 'Branding & Design', to: '/ux/logo-design' },
    { label: 'Online Reputation', to: '/services/orm' },
    { label: 'Influencer Marketing', to: '/services/influencer-marketing' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer-root">
      {/* Newsletter strip */}
      <div className="footer-newsletter">
        <div className="container footer-newsletter-inner">
          <div className="footer-nl-text">
            <h3>Ready to Grow Your Business?</h3>
            <p>Join 500+ brands who trust Fabulous Media for real results.</p>
          </div>
          <Link to="/contact" className="btn btn-red footer-nl-btn">
            Start Your Growth Journey <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand col */}
          <div className="footer-brand-col">
            <Link to="/">
              <img
                src="https://content.app-sources.com/s/5059166616638299/uploads/Brand/digital-agency-2669171.png?format=webp"
                alt="Fabulous Media"
                className="footer-logo"
              />
            </Link>
            <p className="footer-tagline-text">
              Increased Turnovers, Not Just Followers. We are a premium invite-only digital agency driving real business growth.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-btn">
                <FacebookIcon size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-btn">
                <InstagramIcon size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social-btn">
                <LinkedinIcon size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="footer-social-btn">
                <TwitterIcon size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="footer-social-btn">
                <YoutubeIcon size={16} />
              </a>
            </div>

            {/* Contact info */}
            <div className="footer-contact-info">
              <div className="footer-contact-row">
                <MapPin size={14} className="footer-contact-icon" />
                <span>Sector 44, Gurgaon, Haryana 122003</span>
              </div>
              <div className="footer-contact-row">
                <Phone size={14} className="footer-contact-icon" />
                <a href="tel:+919999999999">+91 99999 99999</a>
              </div>
              <div className="footer-contact-row">
                <Mail size={14} className="footer-contact-icon" />
                <a href="mailto:hello@fabulousmedia.in">hello@fabulousmedia.in</a>
              </div>
            </div>
          </div>

          {/* Services col */}
          <div>
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links-list">
              {footerLinks.services.map((lk) => (
                <li key={lk.to}>
                  <Link to={lk.to} className="footer-link">
                    <ArrowRight size={12} className="footer-link-arrow" />
                    {lk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links-list">
              {footerLinks.company.map((lk) => (
                <li key={lk.to}>
                  <Link to={lk.to} className="footer-link">
                    <ArrowRight size={12} className="footer-link-arrow" />
                    {lk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions col */}
          <div>
            <h4 className="footer-heading">Solutions</h4>
            <ul className="footer-links-list">
              {footerLinks.solutions.map((lk) => (
                <li key={lk.to}>
                  <Link to={lk.to} className="footer-link">
                    <ArrowRight size={12} className="footer-link-arrow" />
                    {lk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Fabulous Media. All rights reserved. Crafted with ❤️ for growth.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy" className="footer-bottom-link">Privacy Policy</Link>
            <span className="footer-bottom-sep">|</span>
            <Link to="/terms" className="footer-bottom-link">Terms of Service</Link>
            <span className="footer-bottom-sep">|</span>
            <Link to="/sitemap" className="footer-bottom-link">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
