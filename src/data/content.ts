export const team = {
  name: 'SYNCORE',
  domain: 'Artificial Intelligence / Machine Learning',
  members: ['D. Hemapriya', 'M. Sivatharani', 'S. Guru Prasanth', 'M. Jai Shree'],
}

export const problems = [
  {
    title: 'Pricing decisions are reactive',
    body:
      'Businesses manually set prices without real-time market signals, leaving money on the table or losing customers to competitors.',
  },
  {
    title: 'Customer churn goes unaddressed',
    body:
      'Businesses lose subscribers silently because there is no intelligent system to intercept and negotiate retention in real time.',
  },
  {
    title: 'Vendor negotiations are slow',
    body:
      'Procurement teams spend weeks negotiating contracts that an AI could resolve in minutes using benchmark data.',
  },
  {
    title: 'No unified solution exists',
    body:
      'Current tools solve one domain at a time — there is no single platform that handles all negotiation scenarios intelligently.',
  },
  {
    title: 'Hiring offers miss the mark',
    body:
      'HR teams overpay or underpay candidates due to a lack of real-time salary intelligence and negotiation strategy.',
  },
  {
    title: 'Custom scenarios are ignored',
    body:
      'Niche or personal negotiation needs — freelance, real estate, car buying — have no AI support whatsoever.',
  },
]

export const platforms = [
  {
    id: '01',
    name: 'Pricing Negotiator',
    tagline: 'Real-time price optimisation',
    body: 'For e-commerce, SaaS, and B2B bulk orders — reads demand signals and competitor pricing to counter in real time.',
    icon: 'Tag',
  },
  {
    id: '02',
    name: 'Vendor Negotiator',
    tagline: 'Contract & supplier negotiation',
    body: 'For procurement, supply chain, and legal teams — benchmarks vendor terms and negotiates contracts autonomously.',
    icon: 'Handshake',
  },
  {
    id: '03',
    name: 'Hiring Negotiator',
    tagline: 'Salary & offer negotiation',
    body: 'For HR teams, job seekers, and recruiters — matches offers to live market compensation data on both sides of the table.',
    icon: 'Users',
  },
  {
    id: '04',
    name: 'Retention Negotiator',
    tagline: 'Churn prevention, live',
    body: 'For SaaS, telecom, and loyalty-based businesses — intercepts at-risk customers and negotiates retention before they leave.',
    icon: 'RefreshCcw',
  },
  {
    id: '05',
    name: 'Custom Builder',
    tagline: 'Any user, any scenario',
    body: 'Freelance, real estate, car buying — define any negotiation from scratch and let the AI engine handle it fully.',
    icon: 'Wand2',
  },
]

export const features = [
  {
    title: 'Real-time context',
    body: 'Reads user history, market data, and counterparty behaviour before making any move.',
    icon: 'ScanEye',
  },
  {
    title: 'Dynamic strategy',
    body: 'Switches between collaborative, competitive, and compromise tactics mid-negotiation.',
    icon: 'Shuffle',
  },
  {
    title: 'Multi-objective balancing',
    body: 'Optimises cost, speed, relationship, and risk simultaneously — not just price.',
    icon: 'Scale',
  },
  {
    title: 'Autonomous execution',
    body: 'AI opens bids, handles counters, closes deals — a human approves only the final outcome.',
    icon: 'Bot',
  },
  {
    title: 'Role-based dashboards',
    body: 'Each user type gets a tailored UI — HR sees a different view than a buyer or a candidate.',
    icon: 'LayoutDashboard',
  },
  {
    title: 'Custom builder',
    body: 'Any user, any scenario — freelancer, car buyer, property — the AI handles it fully.',
    icon: 'PenLine',
  },
]

export const architectureLayers = [
  {
    label: 'Frontend layer',
    detail: '5 platform dashboards (Pricing / Vendor / Hiring / Retention / Custom) — React.js, role-based UI.',
  },
  {
    label: 'API gateway',
    detail: 'REST API — routes requests from each dashboard to the correct AI module — Node.js / FastAPI.',
  },
  {
    label: 'Context engine',
    detail: 'Reads user history, market data, and counterparty signals — builds situational awareness before acting.',
  },
  {
    label: 'Strategy picker',
    detail: 'Selects the negotiation tactic — collaborative, competitive, or compromise — based on real-time signals.',
  },
  {
    label: 'LLM core',
    detail: 'GPT-4 / Claude — generates natural language offers, counter-offers, scripts, and deal summaries.',
  },
  {
    label: 'Offer generator',
    detail: 'Builds structured deal proposals with fallback options — respects user-defined walk-away limits.',
  },
  {
    label: 'Deal tracker',
    detail: 'Logs every negotiation round, outcome, and strategy shift for later analysis.',
  },
  {
    label: 'Data layer',
    detail: 'PostgreSQL for deal records, Redis for real-time state, and external market APIs for pricing benchmarks.',
  },
]

export const techStack = [
  { category: 'Frontend', items: ['React', 'TypeScript'] },
  { category: 'Backend', items: ['FastAPI', 'Node.js', 'WebSocket'] },
  { category: 'AI Core', items: ['GPT-4', 'Claude', 'LangChain', 'Prompt Engineering'] },
  { category: 'Database', items: ['PostgreSQL', 'Redis', 'Pinecone Vector DB'] },
  { category: 'External APIs', items: ['Market Pricing', 'Salary Benchmarks', 'CRM'] },
  { category: 'Deployment', items: ['AWS', 'Docker', 'GitHub CI/CD'] },
]

export const innovations = [
  {
    title: 'First multi-domain negotiation platform',
    body:
      'Every competitor solves one domain — Pactum handles vendor only, Churnkey handles retention only. We cover all five under one AI engine. No one else has done this.',
    compare: 'vs. Pactum, Churnkey',
  },
  {
    title: 'Custom negotiation builder',
    body:
      'A world first — no existing tool lets a user define their own negotiation from scratch. This makes our platform an infrastructure layer open to every industry, not a fixed-use product.',
    compare: 'category-defining',
  },
  {
    title: 'Truly autonomous, not just assistive',
    body:
      'Tools like Salesforce Einstein only suggest next steps. Our AI actually executes the negotiation — opening bids, handling counters, switching strategy mid-deal, and closing. A human only approves the result.',
    compare: 'vs. Salesforce Einstein',
  },
]

export const impact = [
  { title: 'Saves time', body: 'Days of negotiation done in minutes.' },
  { title: 'Protects revenue', body: 'Smarter pricing and retention grows income.' },
  { title: 'Fair hiring', body: "Candidates get market rates, companies don't overpay." },
  { title: 'SMB power', body: 'Small businesses get enterprise-grade negotiation.' },
]

export const futureScope = [
  { title: 'Voice agent', body: 'AI conducts live phone negotiations.' },
  { title: 'AI-to-AI deals', body: 'Two AI agents negotiate autonomously.' },
  { title: 'Industry models', body: 'Healthcare, real estate, and legal fine-tuning.' },
  { title: 'API marketplace', body: 'Negotiation-as-a-service for any product.' },
]

export const roadmap = [
  { phase: 'Phase 1', title: 'Hackathon MVP', when: 'Now' },
  { phase: 'Phase 2', title: 'Live product launch', when: '1–3 months' },
  { phase: 'Phase 3', title: 'Scale + voice AI', when: '3–9 months' },
  { phase: 'Phase 4', title: 'Global API platform', when: '9–18 months' },
]
