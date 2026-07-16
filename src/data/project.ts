import {
  BarChart3,
  Camera,
  ChartNoAxesCombined,
  CircleUserRound,
  Database,
  FileCheck2,
  Filter,
  Fingerprint,
  LocateFixed,
  MapPinned,
  Route,
  ShieldCheck,
  Smartphone,
  UsersRound,
  Workflow,
} from 'lucide-react'

export const features = [
  {
    icon: MapPinned,
    title: 'Location-first reporting',
    copy: 'Capture coordinates automatically, reverse-geocode an address, preview the point on a map, and route the issue to the right place.',
    accent: 'blue',
  },
  {
    icon: Camera,
    title: 'Evidence that travels',
    copy: 'Attach up to three compressed photos from the camera or gallery so teams receive useful visual context from the start.',
    accent: 'violet',
  },
  {
    icon: Workflow,
    title: 'Track every handoff',
    copy: 'Follow a complaint from open to in progress, resolved, and closed with comments, timestamps, assignees, and status history.',
    accent: 'green',
  },
  {
    icon: Route,
    title: 'Field-ready operations',
    copy: 'Nearby-issue discovery, route guidance, location maps, and a dedicated field-agent workspace turn reports into on-ground action.',
    accent: 'amber',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'GIS intelligence',
    copy: 'Filter by type, status, and date; inspect clusters and heatmaps; draw analysis areas; and understand trends over time.',
    accent: 'cyan',
  },
  {
    icon: ShieldCheck,
    title: 'Built for every role',
    copy: 'Citizens, field agents, department admins, and super admins each get guarded routes and purpose-built dashboards.',
    accent: 'rose',
  },
]

export const screens = [
  {
    id: 'login',
    eyebrow: '01 · Entry',
    title: 'Secure sign in',
    description: 'Email and password authentication with persisted sessions gets returning citizens back to their work quickly.',
    benefit: 'Less friction, without losing secure session handling.',
  },
  {
    id: 'signup',
    eyebrow: '02 · Onboarding',
    title: 'Create an account',
    description: 'A validated registration flow collects contact details, confirms credentials, and creates a public-user profile.',
    benefit: 'A clear first step for new community members.',
  },
  {
    id: 'dashboard',
    eyebrow: '03 · Home',
    title: 'See what needs attention',
    description: 'Live totals, status progress, personal reports, and issues within five kilometres come together in one mobile dashboard.',
    benefit: 'Every report and next action is visible at a glance.',
  },
  {
    id: 'report',
    eyebrow: '04 · Report',
    title: 'Document the issue',
    description: 'Choose a category, describe the problem, attach evidence, capture location, and optionally report anonymously.',
    benefit: 'Better inputs give response teams a better head start.',
  },
  {
    id: 'detail',
    eyebrow: '05 · Follow-up',
    title: 'Track the response',
    description: 'Review status, category, images, map location, reporter details, comments, timestamps, and nearby complaints.',
    benefit: 'Citizens can see progress instead of reporting into a black box.',
  },
  {
    id: 'settings',
    eyebrow: '06 · Account',
    title: 'Manage your profile',
    description: 'Update profile details and image, change the account password, or securely end the current session.',
    benefit: 'Identity and security controls stay within easy reach.',
  },
] as const

export type ScreenId = (typeof screens)[number]['id']

export const workflow = [
  { step: '01', title: 'Join', copy: 'Create a citizen account or sign in to a persistent Supabase session.', icon: CircleUserRound },
  { step: '02', title: 'Pin', copy: 'Let the app detect the issue location or confirm it on the map.', icon: LocateFixed },
  { step: '03', title: 'Report', copy: 'Add a category, explanation, evidence, and anonymity preference.', icon: FileCheck2 },
  { step: '04', title: 'Resolve', copy: 'Departments triage, assign, update, and close the complaint.', icon: UsersRound },
]

export const tech = [
  { name: 'Expo + React Native', detail: 'Cross-platform mobile client', icon: Smartphone },
  { name: 'React', detail: 'Role-based web workspaces', icon: BarChart3 },
  { name: 'Supabase', detail: 'Auth, Postgres, realtime, storage', icon: Database },
  { name: 'Leaflet + Turf', detail: 'Maps and spatial analysis', icon: MapPinned },
  { name: 'AHP engine', detail: 'Multi-criteria complaint priority', icon: Filter },
  { name: 'Guarded access', detail: 'Four operational user roles', icon: Fingerprint },
]

export const faqs = [
  {
    question: 'Who is CivicMapTrack for?',
    answer: 'Citizens use the mobile or web experience to report and follow local issues. Field agents, department administrators, and super administrators use role-specific web dashboards to triage and resolve them.',
  },
  {
    question: 'What can citizens attach to a report?',
    answer: 'A title, detailed description, database-driven category, current map location and reverse-geocoded address, plus up to three compressed photos. Reports can also be submitted anonymously.',
  },
  {
    question: 'How does prioritization work?',
    answer: 'The repository includes an Analytic Hierarchy Process (AHP) engine that scores complaints across configurable criteria. Web analytics add status, category, department, time-series, heatmap, and spatial views.',
  },
  {
    question: 'Which permissions does Android request?',
    answer: 'Foreground coarse/fine location, camera, media access, file access on relevant Android versions, and internet connectivity. Each enables reporting, evidence capture, maps, or cloud synchronization.',
  },
  {
    question: 'Is an iPhone version available?',
    answer: 'The Expo project includes an iOS bundle identifier and tablet support, but no App Store release is present in the repository. The download card is intentionally marked as planned.',
  },
  {
    question: 'Where should the APK be hosted?',
    answer: 'Use the existing Cloudflare R2 setup (or a versioned GitHub Release) and place its public or signed URL in VITE_ANDROID_APK_URL. This keeps a 72+ MB binary out of the landing-page deployment and repository history.',
  },
]
