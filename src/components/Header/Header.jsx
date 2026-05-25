import { useState, useRef, useEffect, useCallback } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ThumbsUp, MapPin, Globe, LayoutGrid, Zap, Users, TrendingUp, Monitor, Building2, Briefcase, Phone } from 'lucide-react'
import './Header.css'

const FacebookIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedinIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

// ─── Mega Menu Data ──────────────────────────────────────────────────────────
const megaMenus = {
  home: {
    columns: [
      {
        icon: <MapPin size={20} />,
        title: 'Presence – India',
        links: [
          { label: 'Gurgaon', to: '/location/gurgaon' },
          { label: 'Delhi', to: '/location/delhi' },
          { label: 'Jaipur', to: '/location/jaipur' },
          { label: 'Mumbai', to: '/location/mumbai' },
          { label: 'Bangalore', to: '/location/bangalore' },
        ],
      },
      {
        icon: <Globe size={20} />,
        title: 'Presence – Global',
        links: [
          { label: 'USA', to: '/location/usa' },
        ],
        extra: {
          icon: <Users size={20} />,
          title: 'About Us',
          links: [
            { label: 'Careers', to: '/careers' },
            { label: 'Contact Us', to: '/contact' },
          ],
        },
      },
      {
        icon: <LayoutGrid size={20} />,
        title: 'Digital Agency Services',
        links: [
          { label: 'Integrated Digital Marketing', to: '/services/integrated-digital-marketing' },
          { label: 'SEO Service', to: '/services/seo' },
          { label: 'Social Media Marketing Service', to: '/services/social-media-marketing' },
          { label: 'Facebook Marketing Service', to: '/services/facebook-marketing' },
          { label: 'Digital Marketing Agency', to: '/services/digital-marketing' },
          { label: 'PPC & Paid Ads Service', to: '/services/ppc-paid-ads' },
          { label: 'Digital Marketing Planning', to: '/services/digital-marketing-planning' },
          { label: 'Content Marketing Service', to: '/services/content-marketing' },
        ],
      },
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
  },

  digital: {
    columns: [
      {
        icon: <Zap size={20} />,
        title: 'Social Media Marketing',
        links: [
          { label: 'Social Media Marketing', to: '/services/social-media-marketing' },
          { label: 'Facebook Marketing', to: '/services/facebook-marketing' },
          { label: 'Influencer Marketing', to: '/services/influencer-marketing' },
        ],
        extra: {
          icon: <TrendingUp size={20} />,
          title: 'Paid Ads',
          links: [
            { label: 'PPC & Paid Ads', to: '/services/ppc-paid-ads' },
            { label: 'Google Ads', to: '/services/google-ads' },
          ],
        },
      },
      {
        icon: <LayoutGrid size={20} />,
        title: 'Content Marketing',
        links: [
          { label: 'Content Marketing', to: '/services/content-marketing' },
          { label: 'Social Media Management', to: '/services/social-media-management' },
          { label: 'Infographics', to: '/services/infographics' },
        ],
        extra: {
          icon: <Globe size={20} />,
          title: 'Organic Search',
          links: [
            { label: 'SEO Services', to: '/services/seo' },
            { label: 'SEO Audit', to: '/services/seo-audit' },
            { label: 'Speed Optimization', to: '/services/speed-optimization' },
          ],
        },
      },
      {
        icon: <Users size={20} />,
        title: 'Reputation Management',
        links: [
          { label: 'Digital PR', to: '/services/digital-pr' },
          { label: 'Press Release', to: '/services/press-release' },
          { label: 'Online Reputation Management', to: '/services/orm' },
        ],
        extra: {
          icon: <Building2 size={20} />,
          title: 'Integrated Marketing',
          links: [
            { label: 'Outdoor Marketing', to: '/services/outdoor-marketing' },
          ],
        },
      },
    ],
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&q=80',
  },

  revenue: {
    columns: [
      {
        icon: <Zap size={20} />,
        title: 'Marketing Automation',
        links: [
          { label: 'Drip Marketing', to: '/revenue/drip-marketing' },
          { label: 'Live Chat for Business', to: '/revenue/live-chat' },
          { label: 'Chatbots for Business', to: '/revenue/chatbots' },
        ],
        extra: {
          icon: <TrendingUp size={20} />,
          title: 'Inbound Marketing',
          links: [
            { label: 'Content Marketing', to: '/services/content-marketing' },
            { label: 'Email Marketing', to: '/revenue/email-marketing' },
          ],
        },
      },
      {
        icon: <LayoutGrid size={20} />,
        title: 'Conversion Rate Optimization',
        links: [
          { label: 'Landing Pages & Funnels', to: '/revenue/landing-pages' },
          { label: 'Buyer Persona', to: '/revenue/buyer-persona' },
        ],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80',
      },
      {
        icon: <Briefcase size={20} />,
        title: 'B2B Marketing',
        links: [
          { label: 'Entrepreneur', to: '/revenue/entrepreneur' },
        ],
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
      },
    ],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },

  ux: {
    columns: [
      {
        icon: <Monitor size={20} />,
        title: 'Website Design',
        links: [
          { label: 'Website Redesign', to: '/ux/website-redesign' },
          { label: 'Landing Page', to: '/ux/landing-page' },
          { label: 'Microsites', to: '/ux/microsites' },
          { label: 'Ecommerce Website', to: '/ux/ecommerce' },
        ],
        extra: {
          icon: <LayoutGrid size={20} />,
          title: 'UI & UX Design',
          links: [
            { label: 'Website Design', to: '/ux/ui-ux-design' },
          ],
        },
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&q=80',
      },
      {
        icon: <Globe size={20} />,
        title: 'Web Services',
        links: [
          { label: 'Hosting', to: '/ux/hosting' },
          { label: 'Domain', to: '/ux/domain' },
          { label: 'G-Suite', to: '/ux/gsuite' },
        ],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&q=80',
      },
      {
        icon: <Zap size={20} />,
        title: 'Branding',
        links: [
          { label: 'Logo', to: '/ux/logo-design' },
          { label: 'Print Design', to: '/ux/print-design' },
        ],
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&q=80',
      },
    ],
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80',
  },

  industries: {
    columns: [
      {
        icon: <Building2 size={20} />,
        title: 'Education Marketing',
        links: [
          { label: 'Small Business Marketing', to: '/industries/small-business' },
          { label: 'Email Marketing', to: '/revenue/email-marketing' },
        ],
        extra: {
          icon: <Zap size={20} />,
          title: 'Dermatology',
          links: [
            { label: 'Derma Miracle', to: '/caselets/derma-miracle' },
          ],
        },
      },
      {
        icon: <LayoutGrid size={20} />,
        title: 'Institute',
        links: [
          { label: 'Eden IAS', to: '/caselets/eden-ias' },
          { label: 'Chanakya IAS Academy', to: '/caselets/chanakya-ias' },
        ],
        extra: {
          icon: <TrendingUp size={20} />,
          title: 'Health & Wellness',
          links: [
            { label: 'Health Upwardly Mobile', to: '/caselets/health-upwardly' },
            { label: 'Wellpro', to: '/caselets/wellpro' },
            { label: 'WakeUp Life', to: '/caselets/wakeup-life' },
            { label: 'Kadji Care', to: '/caselets/kadji-care' },
          ],
        },
      },
      {
        icon: <Briefcase size={20} />,
        title: 'Business',
        links: [
          { label: 'Airlines Technology', to: '/caselets/airlines-technology' },
          { label: 'Artsy Craftsy', to: '/caselets/artsy-craftsy' },
          { label: 'Masan Group', to: '/caselets/masan-group' },
          { label: 'Olive Serviced Apartment', to: '/caselets/olive' },
        ],
        viewMore: { label: 'View More →', to: '/caselets' },
      },
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80',
  },
}

// ─── NavLink items ────────────────────────────────────────────────────────────
const navItems = [
  { label: 'HOME', to: '/', menuKey: 'home' },
  { label: 'DIGITAL SERVICE HUB', to: '/digital-service-hub', menuKey: 'digital' },
  { label: 'REVENUE MARKETING & CRO', to: '/revenue-marketing-cro', menuKey: 'revenue' },
  { label: 'UX & INTERACTIVE', to: '/ux-interactive', menuKey: 'ux' },
  { label: 'INDUSTRIES & CASELETS', to: '/caselets', menuKey: 'industries' },
]

// ─── MegaMenu Column ─────────────────────────────────────────────────────────
function MegaMenuColumn({ col }) {
  return (
    <div className="mega-col">
      <div className="mega-col-section">
        <div className="mega-col-title">
          <span className="mega-col-icon">{col.icon}</span>
          <span>{col.title}</span>
        </div>
        <ul className="mega-col-links">
          {col.links.map((lk) => (
            <li key={lk.to}>
              <NavLink to={lk.to} className="mega-link">
                <span className="mega-link-dot" />
                {lk.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      {col.extra && (
        <div className="mega-col-section" style={{ marginTop: '24px' }}>
          <div className="mega-col-title">
            <span className="mega-col-icon">{col.extra.icon}</span>
            <span>{col.extra.title}</span>
          </div>
          <ul className="mega-col-links">
            {col.extra.links.map((lk) => (
              <li key={lk.to}>
                <NavLink to={lk.to} className="mega-link">
                  <span className="mega-link-dot" />
                  {lk.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
      {col.image && (
        <div className="mega-col-img">
          <img src={col.image} alt="" loading="lazy" />
        </div>
      )}
      {col.viewMore && (
        <NavLink to={col.viewMore.to} className="mega-view-more">
          {col.viewMore.label}
        </NavLink>
      )}
    </div>
  )
}

// ─── MegaMenu Dropdown ────────────────────────────────────────────────────────
function MegaMenuDropdown({ menuKey, menuData }) {
  return (
    <motion.div
      className="mega-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      role="region"
      aria-label={`${menuKey} submenu`}
    >
      <div className="mega-menu-inner container">
        <div className="mega-cols">
          {menuData.columns.map((col, i) => (
            <MegaMenuColumn key={i} col={col} />
          ))}
          {menuData.image && (
            <div className="mega-right-img">
              <img src={menuData.image} alt="Agency showcase" loading="lazy" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Mobile Menu ──────────────────────────────────────────────────────────────
function MobileMenu({ isOpen, onClose }) {
  const [openSub, setOpenSub] = useState(null)

  const mobileItems = [
    { label: 'Home', to: '/', key: 'home' },
    { label: 'Digital Service Hub', to: '/digital-service-hub', key: 'digital' },
    { label: 'Revenue Marketing & CRO', to: '/revenue-marketing-cro', key: 'revenue' },
    { label: 'UX & Interactive', to: '/ux-interactive', key: 'ux' },
    { label: 'Industries & Caselets', to: '/caselets', key: 'industries' },
    { label: 'Portfolio', to: '/portfolio', key: null },
    { label: 'Contact', to: '/contact', key: null },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="mobile-menu-overlay"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.32 }}
        >
          <div className="mobile-menu-header">
            <Link to="/" onClick={onClose}>
              <img src="https://content.app-sources.com/s/5059166616638299/uploads/Brand/digital-agency-2669171.png?format=webp" alt="Fabulous Media" style={{ height: 48 }} />
            </Link>
            <button onClick={onClose} className="mobile-close-btn" aria-label="Close menu">
              <X size={24} />
            </button>
          </div>

          <nav className="mobile-nav">
            {mobileItems.map((item) => (
              <div key={item.to} className="mobile-nav-item">
                <div className="mobile-nav-row">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={!item.key ? onClose : undefined}
                  >
                    {item.label}
                  </NavLink>
                  {item.key && megaMenus[item.key] && (
                    <button
                      className="mobile-sub-toggle"
                      onClick={() => setOpenSub(openSub === item.key ? null : item.key)}
                      aria-expanded={openSub === item.key}
                    >
                      <ChevronDown size={18} style={{ transform: openSub === item.key ? 'rotate(180deg)' : 'none', transition: '0.25s' }} />
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {item.key && openSub === item.key && megaMenus[item.key] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="mobile-sub-links">
                        {megaMenus[item.key].columns.flatMap((col) => [
                          ...col.links,
                          ...(col.extra?.links || []),
                        ]).map((lk) => (
                          <NavLink key={lk.to} to={lk.to} className="mobile-sub-link" onClick={onClose}>
                            → {lk.label}
                          </NavLink>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <Link to="/contact" className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose}>
              Get Started Now
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Main Header ──────────────────────────────────────────────────────────────
export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const closeTimer = useRef(null)
  const location = useLocation()

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Resize tracking
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900)
    }

    handleResize()

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Close menu on route change
  useEffect(() => {
    setActiveMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  const openMenu = useCallback((key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setActiveMenu(key)
  }, [])

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 300)
  }, [])

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current) }, [])

  const isHomePage = location.pathname === '/'
  const showHeroHeader = isHomePage && !isScrolled && !isMobile
  const headerMode = showHeroHeader ? 'heroOverlayHeader' : 'stickyHeader'

  return (
    <>
      <header className={`site-header ${headerMode}`} id="site-header">
        {/* ── Top Bar ── */}
        <div className="header-top">
          <div className="container header-top-inner">
            {/* Logo */}
            <Link to="/" className="header-logo" aria-label="Fabulous Media Home">
              <img
                src="https://content.app-sources.com/s/5059166616638299/uploads/Brand/digital-agency-2669171.png?format=webp"
                alt="Fabulous Media Digital Agency"
              />
            </Link>

            {/* Tagline */}
            <div className="header-tagline">
              <ThumbsUp size={28} strokeWidth={2} className="tagline-icon" />
              <div>
                <p className="tagline-main">Increased Turnovers, Not Just Followers</p>
                <p className="tagline-sub">
                  We are an <em>"Invite Only"</em> Agency.
                </p>
              </div>
            </div>

            {/* Social */}
            <div className="header-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">
                <FacebookIcon size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            </div>

            {/* Hamburger (mobile) */}
            <button
              className="hamburger-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* ── Primary Navbar ── */}
        <nav
          className="navbar"
          onMouseLeave={scheduleClose}
          onMouseEnter={cancelClose}
          aria-label="Primary navigation"
        >
          <div className="container navbar-inner">
            {/* Hero overlay logo */}
            <Link to="/" className="navbar-logo" aria-label="Fabulous Media Home">
              <img
                src="https://content.app-sources.com/s/5059166616638299/uploads/Brand/digital-agency-2669171.png?format=webp"
                alt="Fabulous Media"
              />
            </Link>

            {/* Nav items */}
            <ul className="nav-list" role="menubar">
              {navItems.map((item, idx) => {
                const isActive = activeMenu === item.menuKey
                return (
                  <li
                    key={item.to}
                    className="nav-item"
                    role="none"
                    onMouseEnter={() => openMenu(item.menuKey)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive: routeActive }) =>
                        `nav-link ${routeActive ? 'nav-link--active' : ''} ${isActive ? 'nav-link--hover' : ''}`
                      }
                      role="menuitem"
                      aria-haspopup="true"
                      aria-expanded={isActive}
                    >
                      {item.label}
                      <span className="nav-underline" />
                    </NavLink>
                    {idx < navItems.length - 1 && <span className="nav-separator" aria-hidden="true" />}
                  </li>
                )
              })}
            </ul>

            {/* CTA Buttons */}
            <div className="navbar-ctas">
              <NavLink
                to="/portfolio"
                className={({ isActive }) => `nav-cta-portfolio ${isActive ? 'active' : ''}`}
              >
                PORTFOLIO
              </NavLink>
              {showHeroHeader ? (
                <a href="tel:+917654484444" className="nav-cta-start nav-cta-phone">
                  <Phone size={15} strokeWidth={3} />
                  <span>+917654484444</span>
                </a>
              ) : (
                <NavLink to="/contact" className="nav-cta-start">
                  GET STARTED NOW
                </NavLink>
              )}
            </div>
          </div>
        </nav>

        {/* ── Mega Menu ── */}
        <div
          className="mega-menu-wrapper"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <AnimatePresence>
            {activeMenu && megaMenus[activeMenu] && (
              <MegaMenuDropdown
                key={activeMenu}
                menuKey={activeMenu}
                menuData={megaMenus[activeMenu]}
              />
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* ── Backdrop ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
