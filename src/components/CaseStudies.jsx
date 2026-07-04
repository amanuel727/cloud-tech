import { useReveal } from '../hooks/useReveal'
import './CaseStudies.css'

const CASES = [
  {
    tag: 'AI AUTOMATION',
    title: "From 14 Hours to 40 Minutes: Automating a Law Firm's Weekly Reporting",
    desc: "A 30-person legal services firm spent every Monday manually compiling case updates, billing summaries, and client reports. Cloud Tech built a pipeline that pulls from their case management tool, drafts every report with AI, and delivers it by 7am — untouched.",
    metric: "95% time saved",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
        <rect x="8" y="6" width="32" height="36" rx="3" stroke="#0CC481" strokeWidth="1.5" fill="rgba(12,196,129,0.06)"/>
        <line x1="14" y1="16" x2="34" y2="16" stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
        <line x1="14" y1="22" x2="34" y2="22" stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <line x1="14" y1="28" x2="26" y2="28" stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <circle cx="34" cy="34" r="7" fill="rgba(12,196,129,0.15)" stroke="#0CC481" strokeWidth="1.5"/>
        <path d="M31 34l2 2 4-4" stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    grad: "#0c2219",
  },
  {
    tag: 'WORKFLOW AI',
    title: "Scaling a SaaS Support Team Without Hiring: AI Triage That Actually Works",
    desc: "A B2B SaaS company was drowning in support tickets — 400+ per week with a team of three. Cloud Tech built an AI layer that reads, categorises, drafts replies, and escalates only the 12% that truly need a human. Response time dropped from 11 hours to under 1.",
    metric: "88% auto-resolved",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
        <circle cx="24" cy="16" r="8" stroke="#0CC481" strokeWidth="1.5" fill="rgba(12,196,129,0.06)"/>
        <path d="M10 38c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6"/>
        <circle cx="36" cy="30" r="5" fill="rgba(12,196,129,0.12)" stroke="#0CC481" strokeWidth="1.5"/>
        <path d="M34.5 30h3M36 28.5v3" stroke="#0CC481" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    grad: "#101b29",
  },
  {
    tag: 'DATA INTELLIGENCE',
    title: "Turning 3 Years of Sales Data Into a Live Forecasting Dashboard",
    desc: "A regional logistics company had three years of messy spreadsheet data and no visibility into what was coming next quarter. Cloud Tech cleaned the data, built an AI forecasting model, and wired it into a live dashboard the CEO checks every morning.",
    metric: "±8% forecast accuracy",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
        <polyline points="6,36 16,24 24,28 34,14 42,18" stroke="#0CC481" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="16" cy="24" r="2.5" fill="#0CC481"/>
        <circle cx="24" cy="28" r="2.5" fill="#0CC481" opacity="0.7"/>
        <circle cx="34" cy="14" r="2.5" fill="#0CC481"/>
        <line x1="6" y1="40" x2="42" y2="40" stroke="rgba(12,196,129,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="6" y1="40" x2="6"  y2="10" stroke="rgba(12,196,129,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    grad: "#191509",
  },
]

function CaseCard({ c, delay }) {
  const ref = useReveal(delay)
  return (
    <article className="cc reveal" ref={ref}>
      <div className="cc__img" style={{ background: c.grad }}>
        <div className="cc__icon-wrap">{c.icon}</div>
        <span className="cc__metric">{c.metric}</span>
      </div>
      <div className="cc__body">
        <span className="cc__label">{c.tag}</span>
        <h3 className="cc__title">{c.title}</h3>
        <p  className="cc__desc">{c.desc}</p>
      </div>
    </article>
  )
}

export default function CaseStudies() {
  const headRef = useReveal()
  return (
    <section className="cases" aria-label="Case studies">
      <div className="cases__head reveal" ref={headRef}>
        <h2 className="cases__title">Work that <span className="green">moved the needle</span></h2>
        <p className="cases__sub">Real problems. Real solutions. Real results.</p>
      </div>
      <div className="cases__grid">
        {CASES.map((c, i) => <CaseCard key={i} c={c} delay={`d${i + 1}`} />)}
      </div>
    </section>
  )
}
