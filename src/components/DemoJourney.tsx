import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  Clipboard,
  ExternalLink,
  KeyRound,
  MapPinned,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'
import './DemoJourney.css'
import './DemoJourneyLive.css'

const VERIFIED_APP_URL = 'https://city-services.netlify.app/'

type DemoAccount = {
  role: string
  icon: typeof UserRound
  color: string
  email?: string
  password?: string
  journey: string[]
}

function getAccounts(): DemoAccount[] {
  return [
    { role: 'Citizen', icon: UserRound, color: 'blue', email: import.meta.env.VITE_DEMO_CITIZEN_EMAIL, password: import.meta.env.VITE_DEMO_CITIZEN_PASSWORD, journey: ['View the personal dashboard', 'Report a mapped issue with evidence', 'Track status and official comments'] },
    { role: 'Field Agent', icon: Wrench, color: 'green', email: import.meta.env.VITE_DEMO_AGENT_EMAIL, password: import.meta.env.VITE_DEMO_AGENT_PASSWORD, journey: ['Open assigned complaints', 'Navigate to the reported location', 'Add progress and resolve the work'] },
    { role: 'Department Admin', icon: Building2, color: 'violet', email: import.meta.env.VITE_DEMO_DEPARTMENT_EMAIL, password: import.meta.env.VITE_DEMO_DEPARTMENT_PASSWORD, journey: ['Review the department queue', 'Assign work to field agents', 'Monitor department performance'] },
    { role: 'Super Admin', icon: ShieldCheck, color: 'amber', email: import.meta.env.VITE_DEMO_ADMIN_EMAIL, password: import.meta.env.VITE_DEMO_ADMIN_PASSWORD, journey: ['See the system-wide overview', 'Manage users and departments', 'Explore maps, analytics, and exports'] },
  ]
}

export function DemoJourney() {
  const [copied, setCopied] = useState<string | null>(null)
  const appUrl = import.meta.env.VITE_APP_URL?.trim() || VERIFIED_APP_URL
  const accounts = getAccounts()

  const copyCredentials = async (account: DemoAccount) => {
    if (!account.email || !account.password) return
    await navigator.clipboard.writeText(`Email: ${account.email}\nPassword: ${account.password}`)
    setCopied(account.role)
    window.setTimeout(() => setCopied(null), 1800)
  }

  return <>
    <section className="section demo-section" id="guide">
      <div className="demo-grid-pattern" />
      <div className="container">
        <Reveal className="demo-heading">
          <div><span className="eyebrow"><BookOpen size={13} /> Guided product tour</span><h2>Don’t just read about it.<br /><em>Experience every role.</em></h2><p>Follow a complaint from citizen report to departmental review, field resolution, and system-wide analysis using the project’s documented demo journey.</p></div>
          <div className="demo-heading-actions"><a className="button button-primary" href={appUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Open live platform</a><a className="button demo-guide-button" href="/documentation.html"><BookOpen size={17} /> Open documentation</a></div>
        </Reveal>

        <Reveal className="demo-url-notice"><BadgeCheck size={17} /><p><strong>Live application verified.</strong> Explore the complete role-based platform at <a href={appUrl} target="_blank" rel="noreferrer">city-services.netlify.app <ExternalLink size={12} /></a>.</p></Reveal>

        <div className="demo-steps" aria-label="Recommended demo sequence">
          <Reveal className="demo-step"><span>01</span><div><Smartphone size={18} /><b>Open the platform</b><p>Launch the live website or install the Android APK.</p></div><ArrowRight size={16} /></Reveal>
          <Reveal className="demo-step" delay={.04}><span>02</span><div><KeyRound size={18} /><b>Choose a role</b><p>Use a configured demo account for that workspace.</p></div><ArrowRight size={16} /></Reveal>
          <Reveal className="demo-step" delay={.08}><span>03</span><div><MapPinned size={18} /><b>Follow the workflow</b><p>Report, assign, update, resolve, and analyze.</p></div></Reveal>
        </div>

        <div className="account-grid">
          {accounts.map((account, index) => {
            const Icon = account.icon
            const configured = Boolean(account.email && account.password)
            const isCopied = copied === account.role
            return <Reveal key={account.role} className={`account-card account-${account.color}`} delay={index * .045}>
              <div className="account-top"><span className="account-icon"><Icon size={19} /></span><div><small>GUIDED PERSONA</small><h3>{account.role}</h3></div><span className="demo-pill">Demo</span></div>
              <div className={`credential-box ${configured ? '' : 'credential-unconfigured'}`}>{configured ? <><div><small>Email</small><code>{account.email}</code></div><div><small>Password</small><code>{account.password}</code></div><button type="button" onClick={() => copyCredentials(account)} aria-label={`Copy ${account.role} demo credentials`}>{isCopied ? <Check size={15} /> : <Clipboard size={15} />}{isCopied ? 'Copied' : 'Copy'}</button></> : <><KeyRound size={16} /><p><strong>Demo login available after setup.</strong><br />Add this role’s dedicated <code>VITE_DEMO_*</code> variables.</p></>}</div>
              <ul>{account.journey.map((item) => <li key={item}><Check size={12} />{item}</li>)}</ul>
            </Reveal>
          })}
        </div>

        <Reveal className="source-guides">
          <div><BookOpen size={18} /><span><b>Product documentation</b><small>Features, system architecture, roles, workflow, and technology.</small></span><a href="/documentation.html#overview">Read docs <ArrowRight size={13} /></a></div>
          <div><ShieldCheck size={18} /><span><b>Client demonstration guide</b><small>A complete walkthrough from citizen report to administrative analysis.</small></span><a href="/documentation.html#guided-demo">Start tour <ArrowRight size={13} /></a></div>
        </Reveal>

        <Reveal className="demo-safety"><ShieldCheck size={18} /><p><strong>Safe demo access:</strong> Only deployment-configured accounts are displayed. Keep production accounts private and use dedicated resettable demo users for public portfolio access.</p></Reveal>
      </div>
    </section>
    <a className="journey-fab" href="/documentation.html"><BookOpen size={17} /><span>Documentation</span></a>
    <a className="live-site-fab" href={appUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /><span>Open live app</span></a>
  </>
}
