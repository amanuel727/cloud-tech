import { useState, useTransition, useRef, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import './FAQ.css'

const FAQS = [
  { q: "How is Cloud Tech different from every other AI company out there?",
    a: "We're workflow specialists first, AI specialists second. We start by understanding how your teams actually work, then reimagine what's possible with AI — without pushing any single tool or platform. We are tool-agnostic, industry-agnostic, but results-obsessed." },
  { q: "How do I know if we're ready for AI?",
    a: "You're ready if you have clear pain points, repetitive work, or untapped data slowing things down. We'll help you figure out what's worth automating — and what's not." },
  { q: "What happens after you deliver?",
    a: "We don't hand off and vanish. We train your people, monitor how it's used, and refine until it runs smoothly without us." },
  { q: "How much internal time will this take?",
    a: "We know that you hired us to get things off of your team's plate. So, we keep your team's involvement focused and efficient — just enough to capture what matters, then we do the rest." },
  { q: "How long until we see real results?",
    a: "You'll typically see a working pilot within weeks, not months. We move fast, test early, and scale only once it's proven." },
  { q: "We don't have clean data or a big tech team — can we still do this?",
    a: "We work with what you have, design around your existing systems, and handle the technical lift so your team can focus on their real work." },
  { q: "We've already tried AI and it didn't work. Why would this be any different?",
    a: "Most teams fail because they start with the wrong use cases or stop at the prototype. We focus only on what's worth building and stay through adoption — so it actually ships and delivers." },
]

// React 19: useTransition keeps the UI responsive during accordion open/close
function FAQItem({ q, a }) {
  const [open, setOpen]         = useState(false)
  const [, startTransition]     = useTransition()   // non-blocking state update
  const bodyRef                 = useRef(null)

  const toggle = () => startTransition(() => setOpen(o => !o))

  // Smooth height animation via CSS custom property
  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    el.style.setProperty('--h', open ? `${el.scrollHeight}px` : '0px')
  }, [open])

  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button
        className="faq-item__q"
        onClick={toggle}
        aria-expanded={open}
      >
        {q}
        <svg className="faq-item__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {/* React 19: --h drives max-height; no JS pixel-polling after mount */}
      <div className="faq-item__body" ref={bodyRef} style={{ '--h': '0px' }}>
        <p>{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const headRef = useReveal()

  return (
    <section className="faq" aria-label="Frequently asked questions">
      <div className="faq__head reveal" ref={headRef}>
        <h2 className="faq__title">FAQs</h2>
        <p  className="faq__sub">You've got questions. We've got answers.</p>
      </div>

      <ul className="faq__list" role="list">
        {FAQS.map((item, i) => (
          <li key={i}><FAQItem {...item} /></li>
        ))}
      </ul>
    </section>
  )
}
