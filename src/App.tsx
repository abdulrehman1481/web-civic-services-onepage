import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Boxes,
  Camera,
  Check,
  ChevronDown,
  CircleDot,
  Code2,
  Download,
  ExternalLink,
  Github,
  Globe2,
  Linkedin,
  LocateFixed,
  Mail,
  Map,
  MapPin,
  Menu,
  MousePointer2,
  Radio,
  Shield,
  Smartphone,
  Sparkles,
  Store,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { BrandMark } from './components/BrandMark'
import { DesktopPreview, ScreenPreview } from './components/ScreenPreview'
import { Reveal } from './components/Reveal'
import { faqs, features, screens, tech, workflow, type ScreenId } from './data/project'

const EMAIL = 'abdulrehman10abd@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/abdul-rehman1481'

function SectionHeading({ eyebrow, title, copy, centered = false }: { eyebrow: string; title: string; copy: string; centered?: boolean }) {
  return (
    <div className={`section-heading ${centered ? 'section-heading-centered' : ''}`}>
      <span className="eyebrow"><Sparkles size={13} /> {eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-nav ${scrolled ? 'site-nav-scrolled' : ''}`}>
      <div className="nav-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#experience">Experience</a>
          <a href="#technology">Technology</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="#download"><Download size={15} /> Get the app</a>
        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <a onClick={close} href="#features">Features</a>
            <a onClick={close} href="#experience">Experience</a>
            <a onClick={close} href="#technology">Technology</a>
            <a onClick={close} href="#about">About</a>
            <a onClick={close} href="#download">Get the app <ArrowRight size={16} /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-blue" />
      <div className="hero-glow hero-glow-green" />
      <div className="container hero-layout">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [0.22, 1, .36, 1] }}>
          <div className="hero-kicker"><span><Radio size={13} /> Civic intelligence, live</span><i /> Built for Pakistan</div>
          <h1>Civic issues,<br /><em>mapped to action.</em></h1>
          <p className="hero-lead">CivicMapTrack gives citizens a fast, transparent way to report community problems—and gives response teams the spatial intelligence to resolve them.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore the platform <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="#download"><Download size={17} /> Download Android</a>
          </div>
          <div className="hero-trust">
            <div className="avatar-stack"><span>AR</span><span><MapPin size={14} /></span><span><Check size={14} /></span></div>
            <p><strong>One connected workflow</strong><br />Citizens · field teams · departments</p>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, x: 26, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: .8, delay: .12, ease: [0.22, 1, .36, 1] }}>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <ScreenPreview screen="dashboard" hero />
          <div className="floating-card floating-card-location"><span><LocateFixed size={16} /></span><div><small>LOCATION CAPTURED</small><b>Islamabad, Pakistan</b></div><BadgeCheck size={17} /></div>
          <div className="floating-card floating-card-status"><span className="pulse-dot" /><div><small>STATUS UPDATED</small><b>In progress → Resolved</b></div></div>
          <div className="map-cluster"><Map size={17} /><span>7 nearby issues</span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#proof" aria-label="Scroll to platform summary"><span>Scroll to explore</span><ArrowDown size={15} /></a>
    </section>
  )
}

function ProofStrip() {
  const items = [
    ['4', 'role-based workspaces'],
    ['6', 'native mobile screens'],
    ['5 km', 'nearby issue discovery'],
    ['Realtime', 'status & comment updates'],
  ]
  return (
    <section className="proof-strip" id="proof">
      <div className="container proof-grid">
        {items.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </div>
    </section>
  )
}

function FeatureSection() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <Reveal><SectionHeading eyebrow="A complete civic loop" title="From street-level signal to accountable response." copy="The product is more than a reporting form. It combines device capabilities, spatial context, operational routing, and live progress into one traceable system." centered /></Reveal>
        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal key={feature.title} delay={index * .04} className={`feature-card accent-${feature.accent}`}>
                <div className="feature-icon"><Icon size={21} /></div>
                <span className="feature-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <div className="feature-line" />
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WorkflowSection() {
  return (
    <section className="section workflow-section">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Citizen journey" title="Four simple moments. One visible outcome." copy="A first-time user can go from account creation to a trackable, evidence-rich report in minutes." /></Reveal>
        <div className="workflow-grid">
          {workflow.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.step} delay={index * .07} className="workflow-step">
                <div className="workflow-top"><span>{item.step}</span><Icon size={20} /></div>
                <h3>{item.title}</h3><p>{item.copy}</p>
                {index < workflow.length - 1 && <ArrowRight className="workflow-arrow" size={18} />}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  const [active, setActive] = useState<ScreenId>('dashboard')
  const current = useMemo(() => screens.find((screen) => screen.id === active) ?? screens[2], [active])
  const reduceMotion = useReducedMotion()

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <Reveal><SectionHeading eyebrow="The mobile experience" title="Every screen has a job to do." copy="These source-accurate interface previews are reconstructed from the six real React Native screens in the repository. They are not generic stock screenshots." centered /></Reveal>
        <div className="experience-shell">
          <div className="screen-selector" role="tablist" aria-label="Mobile app screens">
            {screens.map((screen) => <button key={screen.id} type="button" role="tab" aria-selected={active === screen.id} onClick={() => setActive(screen.id)}><span>{screen.eyebrow.split(' · ')[0]}</span>{screen.title}</button>)}
          </div>
          <div className="experience-stage">
            <div className="experience-copy">
              <span className="preview-label"><CircleDot size={12} /> Source-accurate preview</span>
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
                  <small>{current.eyebrow}</small><h3>{current.title}</h3><p>{current.description}</p>
                  <div className="benefit-callout"><Zap size={17} /><span><b>User benefit</b>{current.benefit}</span></div>
                </motion.div>
              </AnimatePresence>
              <div className="capture-note"><Camera size={15} /><p><strong>Production capture pending</strong>Replace this preview with a real device screenshot when final data is ready.</p></div>
            </div>
            <div className="screen-stage-glow" />
            <AnimatePresence mode="wait">
              <motion.div className="selected-phone" key={active} initial={reduceMotion ? false : { opacity: 0, scale: .96, rotate: -1 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .97, rotate: 1 }} transition={{ duration: .32 }}>
                <ScreenPreview screen={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function OperationsSection() {
  return (
    <section className="section operations-section">
      <div className="container">
        <Reveal><div className="operations-heading"><SectionHeading eyebrow="Beyond the citizen app" title="An operations center for every response team." copy="The companion web platform directs each authenticated role to its own workspace—while administrators retain the complete system view." /><div className="role-pills"><span>Citizen</span><span>Field agent</span><span>Department admin</span><span>Super admin</span></div></div></Reveal>
        <Reveal delay={.1}><DesktopPreview /></Reveal>
        <div className="operations-cards">
          <Reveal className="operation-card"><span><MousePointer2 size={19} /></span><h3>Spatial analysis</h3><p>Marker clusters, heatmaps, buffers, drawn areas, proximity queries, and route guidance reveal where action matters most.</p></Reveal>
          <Reveal className="operation-card" delay={.05}><span><Boxes size={19} /></span><h3>Operational control</h3><p>Manage users and departments, assign field agents, filter queues, export data, and update complaint status.</p></Reveal>
          <Reveal className="operation-card" delay={.1}><span><Code2 size={19} /></span><h3>AHP prioritization</h3><p>A configurable Python engine applies multi-criteria decision analysis to produce an explainable priority order.</p></Reveal>
        </div>
      </div>
    </section>
  )
}

function TechnologySection() {
  return (
    <section className="section technology-section" id="technology">
      <div className="container technology-layout">
        <Reveal className="technology-copy">
          <SectionHeading eyebrow="Engineering underneath" title="Production-minded from client to geospatial core." copy="Built as a connected mobile, web, cloud, and analytics system—with explicit loading states, fallbacks, guarded routes, and robust location parsing throughout." />
          <div className="development-list">
            <div><Check size={15} /><span><b>Realtime by design</b>Live complaint and comment subscriptions keep detail views current.</span></div>
            <div><Check size={15} /><span><b>Resilient location data</b>WKT, GeoJSON, coordinate pairs, and object variants are normalized safely.</span></div>
            <div><Check size={15} /><span><b>Deployment-aware delivery</b>Cloudflare R2 support keeps APK distribution separate from the website bundle.</span></div>
          </div>
        </Reveal>
        <div className="tech-grid">
          {tech.map((item, index) => { const Icon = item.icon; return <Reveal key={item.name} delay={index * .04} className="tech-card"><Icon size={21} /><div><b>{item.name}</b><small>{item.detail}</small></div></Reveal> })}
        </div>
      </div>
      <div className="container architecture-line" aria-label="Application architecture flow">
        <span><Smartphone size={16} /> Mobile</span><i /><span><Globe2 size={16} /> Web</span><i /><span><Shield size={16} /> Supabase</span><i /><span><Map size={16} /> GIS + AHP</span>
      </div>
    </section>
  )
}

function DownloadSection() {
  const [message, setMessage] = useState('')
  const apkUrl = import.meta.env.VITE_ANDROID_APK_URL?.trim()
  const githubUrl = import.meta.env.VITE_GITHUB_URL?.trim()

  const handleApk = () => {
    if (!apkUrl) setMessage('The release APK exists locally. Set VITE_ANDROID_APK_URL to its R2 or GitHub Releases URL before deployment.')
  }

  return (
    <section className="section download-section" id="download">
      <div className="download-orb orb-a" /><div className="download-orb orb-b" />
      <div className="container download-layout">
        <Reveal className="download-copy">
          <span className="eyebrow eyebrow-dark"><Download size={13} /> Take it to the field</span>
          <h2>Report what matters.<br />Track what changes.</h2>
          <p>The Android release build is ready for real-device demos. Store listings can connect to this page when public distribution begins.</p>
          <div className="release-meta"><span><BadgeCheck size={16} /> Release build found</span><span>v1.0.0</span><span>69.3 MiB</span></div>
          {message && <div className="download-message" role="status">{message}</div>}
          <div className="download-actions">
            {apkUrl ? <a className="button button-light" href={apkUrl} target="_blank" rel="noreferrer"><Download size={18} /> Download APK</a> : <button className="button button-light" type="button" onClick={handleApk}><Download size={18} /> Connect APK URL</button>}
            {githubUrl && <a className="button button-outline-light" href={githubUrl} target="_blank" rel="noreferrer"><Github size={18} /> View source</a>}
          </div>
        </Reveal>
        <Reveal className="store-cards" delay={.12}>
          <div className="store-card store-card-live"><span className="store-icon"><Smartphone /></span><div><small>DIRECT INSTALL</small><b>Android APK</b><em><i /> Release available</em></div><ArrowRight /></div>
          <div className="store-card"><span className="store-icon"><Store /></span><div><small>COMING NEXT</small><b>Google Play</b><em>Store listing planned</em></div><span className="soon-pill">Soon</span></div>
          <div className="store-card"><span className="store-icon apple-icon">●</span><div><small>FUTURE RELEASE</small><b>Apple App Store</b><em>iOS project configured</em></div><span className="soon-pill">Planned</span></div>
        </Reveal>
      </div>
    </section>
  )
}

function FaqSection() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <Reveal className="faq-intro"><SectionHeading eyebrow="Know the platform" title="Questions, answered." copy="What the repository tells us about the product, its users, permissions, platforms, and release path." /><a href={`mailto:${EMAIL}`}>Ask a different question <ArrowRight size={15} /></a></Reveal>
        <div className="faq-list">
          {faqs.map((faq, index) => <Reveal key={faq.question} delay={index * .025} className={`faq-item ${open === index ? 'faq-open' : ''}`}><button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}><span>{faq.question}</span><ChevronDown size={18} /></button><AnimatePresence initial={false}>{open === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{faq.answer}</p></motion.div>}</AnimatePresence></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-card">
        <Reveal className="about-copy">
          <span className="eyebrow"><MapPin size={13} /> Built with local purpose</span>
          <h2>Technology should close the distance between a citizen and a response.</h2>
          <p>CivicMapTrack was created by <strong>Abdul Rehman</strong> to make community issues visible, actionable, and accountable through practical GIS technology.</p>
          <p className="urdu">شہریوں کی آواز، بہتری کا راستہ</p>
        </Reveal>
        <Reveal className="contact-card" delay={.1}>
          <div className="contact-avatar">AR<span><BadgeCheck size={16} /></span></div>
          <div><small>DESIGN &amp; DEVELOPMENT</small><h3>Abdul Rehman</h3><p>Full-stack &amp; GIS developer</p></div>
          <div className="contact-links"><a href={`mailto:${EMAIL}`}><Mail size={17} /> Email me <ArrowRight size={15} /></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={14} /></a></div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <BrandMark inverse />
        <p>Location-aware civic reporting and transparent issue resolution for stronger communities.</p>
        <div className="footer-links"><a href="#features">Features</a><a href="#experience">Experience</a><a href="#technology">Technology</a><a href="#download">Download</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} CivicMapTrack Pakistan.</span><span>Designed &amp; developed by Abdul Rehman.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <ProofStrip />
        <FeatureSection />
        <WorkflowSection />
        <ExperienceSection />
        <OperationsSection />
        <TechnologySection />
        <DownloadSection />
        <FaqSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}
