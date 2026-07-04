import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import './Services.css'

/* ─────────────────────────────────────────────
   IDENTIFY ICON
   Magnifying glass whose lens ring draws itself,
   then a crosshair pulses inside — "finding" the
   right opportunity.
───────────────────────────────────────────── */
function IdentifyIcon({ active }) {
  return (
    <div className={`icon-wrap icon-identify ${active ? 'icon--active' : ''}`}>
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Glow filter */}
        <defs>
          <filter id="glow-id" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="glow-strong" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Outer lens circle — draws itself */}
        <circle
          className="id-ring"
          cx="30" cy="30" r="20"
          stroke="#0CC481" strokeWidth="2.5"
          fill="rgba(12,196,129,0.06)"
          filter="url(#glow-id)"
        />

        {/* Inner filled dot — pulses */}
        <circle
          className="id-dot"
          cx="30" cy="30" r="5"
          fill="#0CC481"
          filter="url(#glow-strong)"
        />

        {/* Crosshair lines */}
        <line className="id-cross id-cross--h" x1="14" y1="30" x2="46" y2="30"
          stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        <line className="id-cross id-cross--v" x1="30" y1="14" x2="30" y2="46"
          stroke="#0CC481" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>

        {/* Scanning arc — rotates */}
        <circle
          className="id-scan"
          cx="30" cy="30" r="20"
          stroke="rgba(12,196,129,0.35)" strokeWidth="1.5"
          strokeDasharray="12 100"
          strokeLinecap="round"
        />

        {/* Handle */}
        <line
          className="id-handle"
          x1="45" y1="45" x2="60" y2="60"
          stroke="#0CC481" strokeWidth="3.5"
          strokeLinecap="round"
          filter="url(#glow-id)"
        />
        {/* Handle cap */}
        <circle cx="60" cy="60" r="2.5" fill="#0CC481" className="id-handle-cap" />
      </svg>
    </div>
  )
}

/* ─────────────────────────────────────────────
   DEVELOP ICON
   Three stacked layers that rise up one at a time,
   with connecting nodes — "building" a system.
───────────────────────────────────────────── */
function DevelopIcon({ active }) {
  return (
    <div className={`icon-wrap icon-develop ${active ? 'icon--active' : ''}`}>
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-dev" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Layer 3 — bottom (rises first) */}
        <rect className="dev-layer dev-layer--3"
          x="12" y="52" width="48" height="10" rx="3"
          fill="rgba(12,196,129,0.12)" stroke="#0CC481" strokeWidth="1.5"
          filter="url(#glow-dev)"
        />

        {/* Layer 2 — middle */}
        <rect className="dev-layer dev-layer--2"
          x="16" y="38" width="40" height="10" rx="3"
          fill="rgba(12,196,129,0.18)" stroke="#0CC481" strokeWidth="1.8"
          filter="url(#glow-dev)"
        />

        {/* Layer 1 — top (brightest) */}
        <rect className="dev-layer dev-layer--1"
          x="20" y="24" width="32" height="10" rx="3"
          fill="rgba(12,196,129,0.28)" stroke="#0CC481" strokeWidth="2"
          filter="url(#glow-dev)"
        />

        {/* Code brackets on top layer */}
        <text className="dev-code"
          x="36" y="32.5"
          textAnchor="middle"
          fontSize="7" fontFamily="monospace"
          fill="#0CC481" opacity="0.9"
        >&lt;/&gt;</text>

        {/* Connecting vertical line */}
        <line className="dev-line"
          x1="36" y1="14" x2="36" y2="24"
          stroke="#0CC481" strokeWidth="1.5"
          strokeDasharray="2 2" opacity="0.5"
        />

        {/* Top node */}
        <circle className="dev-node"
          cx="36" cy="12" r="4"
          fill="rgba(12,196,129,0.2)" stroke="#0CC481" strokeWidth="1.8"
          filter="url(#glow-dev)"
        />
        <circle cx="36" cy="12" r="1.8" fill="#0CC481" className="dev-node-inner"/>
      </svg>
    </div>
  )
}

/* ─────────────────────────────────────────────
   ADOPT ICON
   A sprout that grows upward, with two branches
   unfurling left and right — "taking root" in
   the organisation.
───────────────────────────────────────────── */
function AdoptIcon({ active }) {
  return (
    <div className={`icon-wrap icon-adopt ${active ? 'icon--active' : ''}`}>
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-adopt" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Ground / soil line */}
        <line x1="18" y1="62" x2="54" y2="62"
          stroke="rgba(12,196,129,0.3)" strokeWidth="2" strokeLinecap="round"/>

        {/* Main stem — grows up */}
        <line className="adopt-stem"
          x1="36" y1="62" x2="36" y2="20"
          stroke="#0CC481" strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#glow-adopt)"
        />

        {/* Left branch */}
        <path className="adopt-branch adopt-branch--l"
          d="M36 44 Q24 38 20 28"
          stroke="#0CC481" strokeWidth="2"
          strokeLinecap="round" fill="none"
          filter="url(#glow-adopt)"
        />

        {/* Right branch */}
        <path className="adopt-branch adopt-branch--r"
          d="M36 36 Q48 30 52 20"
          stroke="#0CC481" strokeWidth="2"
          strokeLinecap="round" fill="none"
          filter="url(#glow-adopt)"
        />

        {/* Left leaf */}
        <ellipse className="adopt-leaf adopt-leaf--l"
          cx="19" cy="26" rx="7" ry="4.5"
          fill="rgba(12,196,129,0.25)" stroke="#0CC481" strokeWidth="1.5"
          transform="rotate(-30 19 26)"
          filter="url(#glow-adopt)"
        />

        {/* Right leaf */}
        <ellipse className="adopt-leaf adopt-leaf--r"
          cx="53" cy="18" rx="7" ry="4.5"
          fill="rgba(12,196,129,0.25)" stroke="#0CC481" strokeWidth="1.5"
          transform="rotate(20 53 18)"
          filter="url(#glow-adopt)"
        />

        {/* Top bud */}
        <circle className="adopt-bud"
          cx="36" cy="17" r="5"
          fill="rgba(12,196,129,0.3)" stroke="#0CC481" strokeWidth="2"
          filter="url(#glow-adopt)"
        />
        <circle cx="36" cy="17" r="2.5" fill="#0CC481" className="adopt-bud-inner"/>
      </svg>
    </div>
  )
}

/* ─────────────────────────────────────────────
   STEP CARD — slides in from RIGHT on scroll
───────────────────────────────────────────── */
function StepCard({ step }) {
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        // Slide IN when entering viewport (scroll down)
        // Slide BACK OUT (reset) when leaving viewport (scroll up)
        setVisible(entry.isIntersecting)
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className={`step ${visible ? 'step--in' : ''}`}>
      {/* Step number — slides in from LEFT */}
      <span className="step__n" aria-hidden="true">{step.n}</span>

      {/* Card — slides in from RIGHT */}
      <div className="step__card">
        <div className="step__card-shine" aria-hidden="true" />

        {/* Animated icon */}
        <div className="step__icon-wrap">
          {step.icon(visible)}
        </div>

        <div className="step__copy">
          <h3 className="step__title">{step.title}</h3>
          <p  className="step__body">{step.body}</p>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   STEPS DATA
───────────────────────────────────────────── */
const STEPS = [
  {
    n: '1', title: 'Identify', id: 'identify',
    icon: (active) => <IdentifyIcon active={active} />,
    body: "Every project starts with clarity. We start by understanding how your team actually works — where time is being lost, what slows things down, and why work piles up. From there, we find the 5% of opportunities worth building.",
  },
  {
    n: '2', title: 'Develop', id: 'develop',
    icon: (active) => <DevelopIcon active={active} />,
    body: "Once we know what matters, we move quickly and get to the building. Our team plans and develops solutions that fit seamlessly into your existing systems — built the right way, so they work exactly as they should from day one.",
  },
  {
    n: '3', title: 'Adopt', id: 'adopt',
    icon: (active) => <AdoptIcon active={active} />,
    body: "Then we make it real. We work side by side with your teams — training, fine-tuning, and helping them integrate your new systems into their everyday work. By the time we step back, it's not a project anymore — it's just how work gets done.",
  },
]

/* ─────────────────────────────────────────────
   SECTION
───────────────────────────────────────────── */
export default function Services() {
  const headRef = useRef(null)
  const ctaRef  = useRef(null)

  useEffect(() => {
    const els = [headRef.current, ctaRef.current]
    const observers = els.map(el => {
      if (!el) return null
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { el.classList.add('in'); obs.disconnect() } },
        { threshold: 0.2 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  return (
    <section className="svc" id="services" aria-label="Our services">
      <div className="svc__head reveal" ref={headRef}>
        <div className="svc__rule">
          <span className="svc__rule-line" />
          <span className="svc__rule-logo" aria-hidden="true"><Logo size="sm" iconOnly /></span>
          <span className="svc__rule-line" />
        </div>
        <h2 className="svc__title">
          Our days consist of <span className="green">three things…</span>
        </h2>
      </div>

      <div className="svc__steps">
        {STEPS.map(s => (
          <StepCard key={s.id} step={s} />
        ))}
      </div>

      <div className="svc__cta reveal" ref={ctaRef}>
        <a href="#contact" className="btn-ghost">GET IN TOUCH <span className="arrow">›</span></a>
      </div>

      <div className="svc__dots" aria-hidden="true" />
    </section>
  )
}
