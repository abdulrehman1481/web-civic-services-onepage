import {
  ArrowLeft,
  Bell,
  Camera,
  CheckCircle2,
  ChevronRight,
  Eye,
  Image as ImageIcon,
  LockKeyhole,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react'
import type { ScreenId } from '../data/project'

type ScreenPreviewProps = {
  screen: ScreenId
  hero?: boolean
}

function PhoneFrame({ children, hero = false }: { children: React.ReactNode; hero?: boolean }) {
  return (
    <div className={`phone-frame ${hero ? 'phone-frame-hero' : ''}`} aria-label="Source-accurate mobile interface preview">
      <div className="phone-hardware">
        <span className="phone-speaker" />
        <span className="phone-camera" />
      </div>
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><span>● ◔ ▰</span></div>
        {children}
      </div>
      <span className="phone-home" />
    </div>
  )
}

const Logo = () => (
  <div className="screen-brand-logo"><img src="/logo.png" alt="" /></div>
)

function LoginPreview() {
  return (
    <div className="screen-content auth-screen">
      <Logo />
      <h4>Civic Services</h4>
      <p>Report &amp; Track Community Issues</p>
      <label><span>Email</span><div className="fake-input"><User size={14} /> citizen@example.com</div></label>
      <label><span>Password</span><div className="fake-input"><LockKeyhole size={14} /> •••••••• <Eye size={14} /></div></label>
      <button className="screen-primary">Sign In</button>
      <div className="screen-divider"><span />or<span /></div>
      <button className="screen-secondary">Create New Account</button>
      <small>Making communities better, together.</small>
    </div>
  )
}

function SignupPreview() {
  return (
    <div className="screen-content signup-screen">
      <div className="mini-nav"><ArrowLeft size={16} /><span>Create Account</span><i /></div>
      <h4>Join our community today</h4>
      <p>Tell us a little about you.</p>
      <div className="field-row"><div className="fake-input">Abdul</div><div className="fake-input">Rehman</div></div>
      <div className="fake-input">you@example.com</div>
      <div className="fake-input"><Phone size={13} /> +92 305 9601481</div>
      <div className="fake-input"><LockKeyhole size={13} /> ••••••••</div>
      <div className="fake-input"><ShieldCheck size={13} /> Confirm password</div>
      <button className="screen-primary">Create Account</button>
      <small>Already have an account? <b>Sign In</b></small>
    </div>
  )
}

function TinyMap() {
  return (
    <div className="tiny-map" aria-hidden="true">
      <span className="road road-a" /><span className="road road-b" /><span className="road road-c" />
      <span className="water" /><MapPin className="map-pin map-pin-a" size={18} /><MapPin className="map-pin map-pin-b" size={15} />
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="screen-content dashboard-screen">
      <div className="dash-header">
        <div><small>Good day,</small><h4>Abdul</h4></div>
        <div className="dash-actions"><Bell size={15} /><Settings size={15} /></div>
      </div>
      <div className="quick-actions"><button><Plus size={14} />Report</button><button><MapPin size={14} />Nearby</button><button><Settings size={14} />Settings</button></div>
      <div className="mobile-stat-grid">
        <div><span>12</span><small>Total</small></div><div><span>4</span><small>Open</small></div><div><span>3</span><small>In progress</small></div><div><span>5</span><small>Resolved</small></div>
      </div>
      <div className="progress-card">
        <div className="card-heading"><b>Status overview</b><small>42% resolved</small></div>
        <div className="progress-track"><span /></div>
      </div>
      <div className="screen-tabs"><b>My reports <i>12</i></b><span>Nearby <i>7</i></span></div>
      <div className="complaint-card">
        <div><span className="category-pill">Road damage</span><span className="status-pill">In progress</span></div>
        <b>Pothole on Service Road</b><p>Deep pothole causing traffic delays...</p><small><MapPin size={11} /> 1.2 km away</small>
      </div>
      <div className="complaint-card compact"><div><span className="category-pill green">Waste</span><span className="status-pill resolved">Resolved</span></div><b>Missed waste collection</b></div>
    </div>
  )
}

function ReportPreview() {
  return (
    <div className="screen-content report-screen">
      <div className="mini-nav"><ArrowLeft size={16} /><span>Report Complaint</span><i /></div>
      <label><span>Category *</span><div className="fake-input"><span className="category-icon">⌁</span> Road damage <ChevronRight size={13} /></div></label>
      <label><span>Title *</span><div className="fake-input">Pothole on Service Road</div></label>
      <label><span>Description *</span><div className="fake-input textarea">Large pothole near the school entrance is slowing traffic and creating a hazard.</div></label>
      <label><span>Photos <small>0/3</small></span><div className="photo-actions"><button><Camera size={14} /> Camera</button><button><ImageIcon size={14} /> Gallery</button></div></label>
      <label><span>Location</span><TinyMap /></label>
      <div className="location-row"><MapPin size={13} /><span>Location detected</span><button><Navigation size={12} /> Refresh</button></div>
      <div className="anonymous-row"><span className="fake-check" /> <span>Report anonymously</span></div>
      <button className="screen-primary">Submit Complaint</button>
    </div>
  )
}

function DetailPreview() {
  return (
    <div className="screen-content detail-screen">
      <div className="mini-nav"><ArrowLeft size={16} /><span>Complaint Details</span><Menu size={15} /></div>
      <div className="detail-status"><span className="category-pill">Road damage</span><span className="status-pill">In progress</span></div>
      <h4>Pothole on Service Road</h4>
      <p className="detail-copy">Large pothole near the school entrance is slowing traffic and creating a hazard.</p>
      <div className="detail-photo"><div className="photo-sky" /><div className="photo-road" /><span>1 / 2</span></div>
      <div className="info-grid"><div><small>Reported</small><b>Today, 9:12 AM</b></div><div><small>Reporter</small><b>Abdul R.</b></div></div>
      <TinyMap />
      <div className="detail-update"><span><CheckCircle2 size={15} /></span><div><b>Assigned to field team</b><small>Updated 28 minutes ago</small></div></div>
    </div>
  )
}

function SettingsPreview() {
  return (
    <div className="screen-content settings-screen">
      <div className="mini-nav"><ArrowLeft size={16} /><span>Settings</span><i /></div>
      <div className="profile-avatar"><User size={26} /><button><Camera size={11} /></button></div>
      <h4>Abdul Rehman</h4><p>abdulrehman10abd@gmail.com</p>
      <div className="settings-card"><b>Profile information</b><label><span>First name</span><div className="fake-input">Abdul</div></label><label><span>Last name</span><div className="fake-input">Rehman</div></label><label><span>Phone number</span><div className="fake-input">0305-9601481</div></label><button className="screen-primary">Save Profile</button></div>
      <div className="settings-card security"><b>Security</b><div><LockKeyhole size={14} /><span>Change password</span><ChevronRight size={14} /></div></div>
      <button className="logout-button">Log out</button>
    </div>
  )
}

export function ScreenPreview({ screen, hero = false }: ScreenPreviewProps) {
  const view = {
    login: <LoginPreview />,
    signup: <SignupPreview />,
    dashboard: <DashboardPreview />,
    report: <ReportPreview />,
    detail: <DetailPreview />,
    settings: <SettingsPreview />,
  }[screen]

  return <PhoneFrame hero={hero}>{view}</PhoneFrame>
}

export function DesktopPreview() {
  return (
    <div className="desktop-preview" aria-label="Role-based administrator dashboard interface preview">
      <div className="desktop-chrome"><span /><span /><span /><div>civicmaptrack.app/admin</div></div>
      <div className="desktop-app">
        <aside>
          <div className="desktop-brand"><img src="/logo.png" alt="" /> <b>CivicMapTrack</b></div>
          <nav><b>Overview</b><span>Complaints</span><span>Map intelligence</span><span>Departments</span><span>Users</span><span>Analytics</span></nav>
          <small>SUPER ADMIN<br /><strong>Abdul Rehman</strong></small>
        </aside>
        <main>
          <div className="desktop-top"><div><small>OPERATIONS CENTER</small><h4>Good morning, Abdul</h4></div><div><Search size={15} /><Bell size={15} /><span className="desktop-avatar">AR</span></div></div>
          <div className="desktop-stats"><div><small>Total reports</small><b>2,418</b><em>+12.4%</em></div><div><small>Open</small><b>316</b><em>Needs review</em></div><div><small>In progress</small><b>184</b><em>42 assigned</em></div><div><small>Resolved</small><b>1,918</b><em>79.3% rate</em></div></div>
          <div className="desktop-grid">
            <section className="desktop-chart"><div><b>Resolution activity</b><small>Last 30 days</small></div><svg viewBox="0 0 420 130" role="img" aria-label="Rising resolution activity line chart"><defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2563eb" stopOpacity=".24"/><stop offset="1" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs><path d="M0 108 C35 103 54 82 84 88 S142 72 168 77 S220 40 252 54 S312 42 344 28 S390 22 420 9 L420 130 L0 130Z" fill="url(#chart-fill)"/><path d="M0 108 C35 103 54 82 84 88 S142 72 168 77 S220 40 252 54 S312 42 344 28 S390 22 420 9" fill="none" stroke="#2563eb" strokeWidth="3"/></svg></section>
            <section className="desktop-map"><div className="map-grid-lines"/><span className="heat heat-a"/><span className="heat heat-b"/><span className="heat heat-c"/><MapPin className="desktop-pin pin-a" size={22}/><MapPin className="desktop-pin pin-b" size={22}/><div><b>Live issue map</b><small>52 reports in view</small></div></section>
          </div>
          <section className="desktop-table"><div><b>Priority queue</b><small>Intelligently ranked with AHP</small></div><table><tbody><tr><td><i className="priority critical"/>Water main leak</td><td>Water &amp; sanitation</td><td><span>Critical</span></td><td>8 min ago</td></tr><tr><td><i className="priority high"/>Collapsed road shoulder</td><td>Roads</td><td><span>High</span></td><td>24 min ago</td></tr></tbody></table></section>
        </main>
      </div>
    </div>
  )
}
