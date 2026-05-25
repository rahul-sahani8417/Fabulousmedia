import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, BarChart2, Shield, Zap, Sparkles, MessageSquare, Code, Layout, Globe, Search, RefreshCw, Users } from 'lucide-react'

// Rich, specific content for each service slug
const servicesData = {
  // Digital Service Hub (PPC, SEO, PR, Social etc)
  'integrated-digital-marketing': {
    title: 'Integrated Digital Marketing',
    subtitle: '360° omnichannel growth strategy for market leaders.',
    metric: '3.6x Avg ROI',
    icon: <Globe size={32} />,
    desc: 'Aligning search, social, content, and paid acquisition into a single, cohesive engine that captures and converts demand efficiently.',
    features: ['Omnichannel funnel architecture', 'Attribution modeling & analytics', 'Unified messaging & creative direction'],
    process: 'We start by mapping your customer journey, finding friction points, and deploying synchronous campaigns across search, social, and programmatic channels.',
  },
  'seo': {
    title: 'Search Engine Optimization (SEO)',
    subtitle: 'Dominating search results for high-intent keywords.',
    metric: '+280% Traffic YoY',
    icon: <Search size={32} />,
    desc: 'Rank for what matters. Our technical, on-page, and content SEO turns search engines into your largest source of free, high-intent customers.',
    features: ['Technical architecture auditing', 'Semantic content planning', 'Premium authority link building'],
    process: 'We fix underlying code issues, optimise site architecture for Core Web Vitals, and build custom keyword clusters that capture buyers ready to make decisions.',
  },
  'social-media-marketing': {
    title: 'Social Media Marketing',
    subtitle: 'Cultivating digital communities that drive sales.',
    metric: '4.8% Engagement Rate',
    icon: <Sparkles size={32} />,
    desc: 'Social is not about vanity likes. We create thumb-stopping creatives and high-performance social strategies that build brand affinity and drive conversions.',
    features: ['Creative production & styling', 'Growth-focused social strategy', 'Paid social funnel integrations'],
    process: 'We design custom styling guides, produce dynamic short-form videos, and structure targeted campaigns targeting high-lifetime-value customer brackets.',
  },
  'facebook-marketing': {
    title: 'Facebook & Meta Marketing',
    subtitle: 'Bespoke scaling strategies on Instagram & Facebook.',
    metric: '4.2x Avg ROAS',
    icon: <Zap size={32} />,
    desc: 'Unlock the real potential of Meta advertising. We design, deploy, and scale high-ROAS ad structures utilizing advanced dynamic creatives.',
    features: ['Dynamic creative optimization (DCO)', 'Custom pixel & CAPI integration', 'High-LTV lookalike modelling'],
    process: 'We continuously test and iterate visual hooks, scale vertical ad accounts using advantage+ frameworks, and deploy custom CAPI protocols for exact tracking.',
  },
  'digital-marketing': {
    title: 'Digital Marketing Strategy',
    subtitle: 'Bespoke corporate consulting and growth audits.',
    metric: '+45% Operating Margin',
    icon: <BarChart2 size={32} />,
    desc: 'Get direct access to our agency founders for high-level strategy audits, digital transition planning, and marketing budget rationalisation.',
    features: ['Competitor intelligence mapping', 'Unit economics assessment', 'Growth architecture design'],
    process: 'Through a series of deep-dive workshops, we audit your historical data, map your digital inefficiencies, and construct a bespoke 12-month scaling roadmap.',
  },
  'ppc-paid-ads': {
    title: 'PPC & Paid Ads Service',
    subtitle: 'Paid acquisition built on strict unit economics.',
    metric: '-32% Cost Per Acquisition',
    icon: <Zap size={32} />,
    desc: 'No waste. Every rupee of ad spend is accounted for and optimized against profit margin, Customer Acquisition Cost, and Lifetime Value.',
    features: ['Multi-platform ad management', 'Continuous bid & budget automation', 'Conversion-optimized copywriting'],
    process: 'We deploy rapid-testing frameworks to isolate winning hooks, optimize bidding vectors automatically, and design landing pages that maximize ad yields.',
  },
  'digital-marketing-planning': {
    title: 'Digital Marketing Planning',
    subtitle: 'Comprehensive market-entry & product launch strategies.',
    metric: '100% Launch Success',
    icon: <Sparkles size={32} />,
    desc: 'Launching a new brand or entering a new market? We provide the strategic planning, intelligence, and execution roadmap required to win fast.',
    features: ['GTM strategy & product positioning', 'Channel allocation blueprints', 'Predictive CAC & ROI modelling'],
    process: 'We perform deep ethnographic research, isolate your target audience segments, and design a phased launching campaign sequence to capture immediate market share.',
  },
  'content-marketing': {
    title: 'Content Marketing & Strategy',
    subtitle: 'High-authority assets that build brand equity.',
    metric: '3x Content Leads',
    icon: <MessageSquare size={32} />,
    desc: 'Content that sells. We write, design, and syndicate editorial-grade articles, infographics, case studies, and whitepapers that convert readers into buyers.',
    features: ['Editorial-grade content creation', 'Distribution & syndication networks', 'SEO-aligned topic clusters'],
    process: 'We run subject-matter expert interviews, build out deep-dive resource hubs, and syndicates high-quality articles across premium media portals.',
  },
  'influencer-marketing': {
    title: 'Influencer Marketing',
    subtitle: 'Leverage trusted voices to scale your brand.',
    metric: '12M+ Combined Reach',
    icon: <Users size={32} />,
    desc: 'We connect your brand with pre-vetted creators who have real authority, driving genuine engagement and immediate customer trust.',
    features: ['Creator matchmaking & vetting', 'Campaign compliance & contracts', 'ROI-tracked promo funnels'],
    process: 'We handle the complete creative briefing, coordinate direct shipping of products, and run tracked performance loops to trace conversions back to individual creators.',
  },
  'google-ads': {
    title: 'Google Search & Display Ads',
    subtitle: 'Intercept high-intent search queries instantly.',
    metric: '18% CTR in Core Verticals',
    icon: <Search size={32} />,
    desc: 'Show up exactly when your customers are searching. Our Google Ads management drives high-intent clicks directly to your booking or checkout funnels.',
    features: ['Negative keyword insulation', 'Dynamic search ads & PMax', 'Quality score optimization'],
    process: 'We refine quality score factors to reduce your cost-per-click, manage Performance Max campaign structures, and craft highly focused ad copy that boosts CTR.',
  },
  'social-media-management': {
    title: 'Social Media Management',
    subtitle: 'Complete community management & brand styling.',
    metric: '100% Organic Growth',
    icon: <Sparkles size={32} />,
    desc: 'Maintain a premium, active social presence. We handle absolute styling, grid layout, community engagement, and story updates.',
    features: ['Premium aesthetic grid layouts', 'Daily community reply management', 'Active trend monitoring'],
    process: 'We build an elegant monthly editorial calendar, format modern grid graphics in alignment with your corporate fonts, and actively interact with your followers.',
  },
  'infographics': {
    title: 'Infographic Design & Syndication',
    subtitle: 'Synthesizing complex data into visual stories.',
    metric: '500+ Backlinks Built',
    icon: <Layout size={32} />,
    desc: 'Viral, educational visuals. We turn your data, surveys, and processes into premium, shareable infographics that earn high-quality organic links.',
    features: ['Deep research & data aggregation', 'High-end vector graphic styling', 'Publisher outreach & syndication'],
    process: 'Our researchers clean complex datasets, designers create striking flat-vector layouts, and link acquisition specialists pitch the graphic to major publishers.',
  },
  'seo-audit': {
    title: 'Technical SEO Audit',
    subtitle: 'Unlocking hidden search potential.',
    metric: '80+ Core Web Vitals Score',
    icon: <Search size={32} />,
    desc: 'A slow or unindexed site cannot rank. Our technical SEO audits identify underlying script blockages, rendering issues, and indexing bugs.',
    features: ['JavaScript rendering diagnostics', 'Schema markup & structure review', 'Site speed & resource optimization'],
    process: 'We perform a full crawl using leading tools, isolate resource bottlenecks, and output a developer-friendly task list that fixes crawler errors.',
  },
  'speed-optimization': {
    title: 'Speed & Performance Optimization',
    subtitle: 'Optimizing sites for lightning-fast loads.',
    metric: '1.2s Average Load Time',
    icon: <Zap size={32} />,
    desc: 'Speed is a primary ranking and conversion factor. We optimize scripts, stylesheets, assets, and caching configurations to guarantee instant loading.',
    features: ['Next-gen image formatting', 'Critical CSS & script splitting', 'Server-side caching policies'],
    process: 'We implement modern bundlers, deploy lightning-fast CDN assets, and defer third-party scripts to ensure your pages pass Google PageSpeed thresholds.',
  },
  'digital-pr': {
    title: 'Digital PR & Brand Outreach',
    subtitle: 'Placing your brand on major publication portals.',
    metric: '50+ High-Authority Features',
    icon: <Globe size={32} />,
    desc: 'Build massive brand authority and earn permanent backlinks from national news outlets, tech blogs, and niche industry portals.',
    features: ['Journalist query pitching', 'Editorial story creation', 'High-domain-authority mentions'],
    process: 'We design compelling brand hooks, build personal relationships with journalists, and pitch your milestones to land prominent media features.',
  },
  'press-release': {
    title: 'Press Release Distribution',
    subtitle: 'Broadcasting your company announcements worldwide.',
    metric: '250+ Syndication Sites',
    icon: <MessageSquare size={32} />,
    desc: 'Fast, wide-reach distribution. We write high-grade journalistic press releases and syndicate them across reputable global syndicates.',
    features: ['SEO-optimized PR copywriting', 'Global wire network distribution', 'Media report tracking'],
    process: 'We draft your release according to strict AP news guidelines and broadcast it via professional news wires, guaranteeing indexation on Google News.',
  },
  'orm': {
    title: 'Online Reputation Management',
    subtitle: 'Guarding and boosting your brand sentiment online.',
    metric: '4.8★ Avg Sentiment',
    icon: <Shield size={32} />,
    desc: 'Protect your brand identity. We actively monitor social mentions, clean negative search results, and construct a highly positive digital footprint.',
    features: ['Brand mention tracking', 'Negative index mitigation', 'Positive feedback generation'],
    process: 'We deploy proactive sentiment software, structure review campaigns for satisfied clients, and push positive, authority assets to page 1 of search.',
  },
  'outdoor-marketing': {
    title: 'Digital-Out-Of-Home Marketing',
    subtitle: 'Premium ambient media and billboard placements.',
    metric: '5M+ High-Footfall Impressions',
    icon: <Globe size={32} />,
    desc: 'Integrate physical ambient assets into your digital campaign loops. We broker and deploy high-visibility digital screens in premium cities.',
    features: ['Digital screen placement brokering', 'Dynamic localized asset styling', 'QR funnel and attribution setups'],
    process: 'We negotiate placements in high-footfall business parks, design stunning outdoor motion assets, and link them to trackable mobile conversions.',
  },

  // Revenue Marketing & CRO
  'drip-marketing': {
    title: 'Drip Email Campaigns',
    subtitle: 'Nurture cold leads into long-term buyers.',
    metric: '+56% Lead Activation',
    icon: <MessageSquare size={32} />,
    desc: 'Send the exact message at the exact right moment. We deploy multi-stage, behavior-triggered drip email sequences that build value.',
    features: ['Behavioral trigger rules setup', 'Dynamic content personalization', 'Continuous A/B subject line testing'],
    process: 'We set up complete lifecycle rules, write copy that bypasses spam filters, and design responsive layouts that render perfectly on mobile.',
  },
  'live-chat': {
    title: 'Live Chat Optimization',
    subtitle: 'Deploy live agents to seal conversion loops.',
    metric: '+22% Conversion Rates',
    icon: <MessageSquare size={32} />,
    desc: 'Don\'t let ready buyers leave. We integrate premium live chat software and train agents or draft playbooks to convert traffic instantly.',
    features: ['Live chat integration', 'Proactive prompt setup', 'Agent conversion playbooks'],
    process: 'We audit top interaction pages, deploy live chat widgets, set up intent-based popups, and supply custom sales scripts to your team.',
  },
  'chatbots': {
    title: 'AI Conversational Chatbots',
    subtitle: '24/7 automated lead capturing & scaling.',
    metric: '72% Automated Inquiry Resolution',
    icon: <Code size={32} />,
    desc: 'Build smart conversational flows that qualify leads, book calendar slots, and answer customer queries automatically without human delays.',
    features: ['Interactive flow design', 'API & CRM sync setup', 'Natural language parser training'],
    process: 'We analyze your support logs, write custom conversational vectors, construct multi-choice nodes, and sync captures directly to HubSpot/Salesforce.',
  },
  'email-marketing': {
    title: 'High-Performance Email Marketing',
    subtitle: 'Inbox-delivery setups that drive direct sales.',
    metric: '32% Average Open Rate',
    icon: <MessageSquare size={32} />,
    desc: 'Email remains the highest-margin sales channel. We handle list building, server deliverability auditing, graphic design, and copywriting.',
    features: ['SPF/DKIM deliverability audit', 'E-commerce newsletter setups', 'Automated cart recovery flows'],
    process: 'We clean dead segments, install strong authentication records, design stunning HTML layouts, and schedule promotional blasts designed around margin goals.',
  },
  'landing-pages': {
    title: 'Landing Pages & Sales Funnels',
    subtitle: 'High-conversion interactive custom assets.',
    metric: '6.4% Avg Conversion Rate',
    icon: <Layout size={32} />,
    desc: 'Traffic is useless without conversion. We construct lightning-fast, visually premium single-purpose pages structured strictly to sell.',
    features: ['Visual hierarchy modeling', 'Speed-optimized interactive code', 'Custom feedback and multi-step forms'],
    process: 'We draft custom responsive layouts, write highly compelling direct-response copy, implement smooth UI triggers, and run rigorous heatmaps.',
  },
  'buyer-persona': {
    title: 'Audience Profiling & Buyer Persona Mapping',
    subtitle: 'Understand exactly who buys your product.',
    metric: '100% Target Alignment',
    icon: <Users size={32} />,
    desc: 'Stop marketing to everyone. We run intensive data modeling to isolate your most profitable customer archetypes and catalog their pain points.',
    features: ['Deep demographic research', 'Friction-point cataloging', 'Bespoke copywriting guides'],
    process: 'We review existing buyer data, interview actual repeat customers, and create actionable visual persona guides for your advertising teams.',
  },
  'entrepreneur': {
    title: 'Growth Hacking for Entrepreneurs',
    subtitle: 'Rapid, agile growth strategies for founders.',
    metric: '3x Launch Velocity',
    icon: <Zap size={32} />,
    desc: 'Bootstrap with elite methodologies. We supply start-ups and founders with high-speed marketing tests, low-code automations, and viral loops.',
    features: ['Agile testing spreadsheets', 'Low-code system assembly', 'Viral loops & referral mechanics'],
    process: 'We co-design high-velocity weekly sprints, configure cost-effective tech setups, and automate cold outreach lists to acquire initial clients.',
  },

  // UX & Interactive Design
  'website-redesign': {
    title: 'Corporate Website Redesign',
    subtitle: 'Breathe new premium life into your digital presence.',
    metric: '+120% Brand Equity Score',
    icon: <RefreshCw size={32} />,
    desc: 'Your website is your ultimate brand representative. We replace generic template lookups with rich, responsive, animated, premium digital landmarks.',
    features: ['Bespoke high-end layouts', 'Custom micro-animations', 'Modern mobile-first responsive coding'],
    process: 'We conceptualise unique styling grids, convert wireframes into interactive custom assets, and guarantee absolute loading speeds.',
  },
  'landing-page': {
    title: 'High-Conversion Landing Page Design',
    subtitle: 'Direct response design with elite aesthetics.',
    metric: '7.8% Avg Conversion Rate',
    icon: <Layout size={32} />,
    desc: 'Bespoke layouts engineered for single-purpose conversion. Perfect for dynamic paid ad integrations and product rollouts.',
    features: ['Heatmap-backed UI planning', 'Fast-loading styling frameworks', 'Interactive conversion elements'],
    process: 'We optimize the folding layout, place clear, actionable value propositions above the fold, and design fields to reduce form abandonment.',
  },
  'microsites': {
    title: 'Launch & Event Campaign Microsites',
    subtitle: 'Immersive, highly visual single-theme pages.',
    metric: '4x Interactive Engagement',
    icon: <Code size={32} />,
    desc: 'Create buzz. We develop rich, interactive microsites that tell a specific launching story using parallax, audio-visuals, and modern components.',
    features: ['3D element & parallax support', 'Viral social media integration', 'Independent lightning hosting'],
    process: 'We brainstorm creative visual directions, implement lightweight interactive assets, and configure temporary scalable hosting setups.',
  },
  'ecommerce': {
    title: 'High-Performance E-commerce Websites',
    subtitle: 'Sell seamlessly with elite interactive catalogs.',
    metric: '+48% Average Order Value',
    icon: <Globe size={32} />,
    desc: 'Uncompromising user flows. We develop fast-loading e-commerce setups with frictionless checkout loops, custom product builders, and CRM syncs.',
    features: ['Custom shopping cart & checkout', 'Responsive product builder grids', 'Instant inventory synchronizations'],
    process: 'We design layouts that optimize product search speeds, configure lightning checkout APIs, and establish seamless marketing automation tags.',
  },
  'ui-ux-design': {
    title: 'UI & UX Design & Prototyping',
    subtitle: 'Interactive layouts with premium UX structures.',
    metric: '99% Prototype Fidelity',
    icon: <Layout size={32} />,
    desc: 'Validate products before coding. We design beautiful, ultra-fidelity interactive mockups and prototypes backed by thorough user research.',
    features: ['Interactive clickable mockups', 'Comprehensive design token systems', 'User testing and interview loops'],
    process: 'We construct wireframes, translate them into premium style guides, assemble advanced interactive components, and hand off perfect code guidelines.',
  },
  'hosting': {
    title: 'Premium Managed Cloud Hosting',
    subtitle: 'Lightning fast enterprise-level cloud hosting.',
    metric: '99.99% Guaranteed Uptime',
    icon: <Globe size={32} />,
    desc: 'Never crash. We run your platform on high-end cloud configurations with automatic scaling, continuous malware screening, and absolute caching.',
    features: ['Auto-scaling cloud nodes', 'Free SSL & DNS configurations', 'Continuous security patching'],
    process: 'We migrate your files without downtime, set up automated global server networks, and configure robust edge caching layers.',
  },
  'domain': {
    title: 'Domain Portfolio Management',
    subtitle: 'Brokering and securing high-value domains.',
    metric: '100% Secure Acquisitions',
    icon: <Shield size={32} />,
    desc: 'Secure your brand assets. We handle discrete domain acquisitions, broker premium names, and manage absolute domain renewals.',
    features: ['Discrete domain brokering', 'Portfolio audit & assessment', 'Brand protection tracking'],
    process: 'We act as neutral escrow agents to negotiate deals, transfer assets securely, and configure DNS routing globally.',
  },
  'gsuite': {
    title: 'Google Workspace Deployment',
    subtitle: 'Complete corporate email & document integration.',
    metric: 'Zero Data Loss Migration',
    icon: <Users size={32} />,
    desc: 'Scale teamwork. We handle complete deployment, MX records migrations, security restrictions, and corporate folder hierarchies on Google Cloud.',
    features: ['Safe historical email migrations', 'Custom domain MX verification', 'Robust data leak prevention'],
    process: 'We configure security controls, create group email forwarders, and systematically migrate large historic archives to Google Workspace.',
  },
  'logo-design': {
    title: 'Premium Brand Logo Design',
    subtitle: 'Bespoke brand identities for digital leaders.',
    metric: '100% Unique Trademark Ready',
    icon: <Sparkles size={32} />,
    desc: 'A logo should capture your entire mission. We design unique, balanced vector marks with full branding suites, fonts, and patterns.',
    features: ['Bespoke hand-drawn symbols', 'Multi-application responsive formats', 'Vector styling and guidelines'],
    process: 'We analyze your brand essence, sketch original identity concepts, finalize clean typography, and export dynamic vectors.',
  },
  'print-design': {
    title: 'Corporate Collateral Print Design',
    subtitle: 'Premium physical assets matching your online presence.',
    metric: 'Elite Print Fidelity',
    icon: <Layout size={32} />,
    desc: 'Uncompromising texture. We design modern business cards, brand brochures, company envelopes, and exhibition stalls.',
    features: ['High-resolution print vectors', 'Premium CMYK layout styling', 'Stall and banner blueprints'],
    process: 'We align design proportions with physical paper weights, export layout files, and coordinate directly with quality print houses.',
  }
}

const defaultService = {
  title: 'Elite Digital Solution',
  subtitle: 'Premium strategic execution by Fabulous Media.',
  metric: 'Measurable High ROI',
  icon: <Sparkles size={32} />,
  desc: 'Fabulous Media provides cutting-edge strategy, elite visual design, and data-driven execution to accelerate your revenue pipelines.',
  features: ['Senior strategic direction', 'Custom visual aesthetics', 'Rigorous data auditing'],
  process: 'We perform a full analysis of your current assets, design a high-conversion custom campaign loop, and implement tracking integrations to measure growth.',
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const data = servicesData[slug] || defaultService

  return (
    <div>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label" style={{ color: '#e8000d' }}>Service Details</div>
            <h1 className="section-title section-title-white text-xl">
              {data.title}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: 600, marginTop: 16, lineHeight: 1.7 }}>
              {data.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.4fr', gap: 64, alignItems: 'start' }}>
            
            {/* Left Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                <div className="icon-box" style={{ width: 64, height: 64, background: 'rgba(232,0,13,0.06)' }}>
                  {data.icon}
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#e8000d', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Core Offering</span>
                  <h2 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '1.8rem', marginTop: 2 }}>Overview</h2>
                </div>
              </div>

              <p style={{ fontSize: '1.05rem', color: '#333', lineHeight: 1.8, marginBottom: 24, fontWeight: 500 }}>
                {data.desc}
              </p>

              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.25rem', marginBottom: 16 }}>
                How We Deliver Results
              </h3>
              <p style={{ color: '#666', lineHeight: 1.7, marginBottom: 32 }}>
                {data.process}
              </p>

              <div style={{ padding: 32, background: '#f8f8f8', borderRadius: 16, borderLeft: '4px solid #e8000d' }}>
                <h4 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1rem', marginBottom: 10, color: '#111' }}>
                  Why choose Fabulous Media for this service?
                </h4>
                <p style={{ color: '#555', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Our invite-only model means we do not accept generic clients. Every campaign receives deep strategic intervention from our founders and premium styling guidelines to wow your audience and double conversions.
                </p>
              </div>
            </motion.div>

            {/* Right Features & Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ background: '#fafafa', border: '1px solid #e0e0e0', padding: 40, borderRadius: 20 }}
            >
              <div style={{ textAlign: 'center', marginBottom: 32, paddingBottom: 24, borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ fontSize: '0.72rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Proven Outcome Benchmark</span>
                <div style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2.5rem', color: '#e8000d', marginTop: 4 }}>
                  {data.metric}
                </div>
              </div>

              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: '1.05rem', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Key Capabilities
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                {data.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'start', gap: 12 }}>
                    <CheckCircle size={18} color="#e8000d" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#222', lineHeight: 1.4 }}>{feat}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                Apply For Partnership <ArrowRight size={16} />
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
            <Link to="/portfolio" className="btn btn-outline-white">View Caselets</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
