import { useEffect, useRef } from 'react'
import Logo from './Logo'
import './ProblemSection.css'

const LINES = [
  "You bought the AI tools. Read the case studies. Attended the webinars.",
  "But months later, the tools sit unused. The pilots never scaled. And nobody can explain what ROI actually looks like.",
  "Or you're pre-launch — trying to avoid these exact mistakes.",
  "You're not behind. You're just stuck in the same place everyone gets stuck.",
]

/**
 * SpotlightLine — scroll-driven blur/focus effect.
 *
 * Uses a rAF-throttled scroll listener to measure how far
 * the line's centre is from the viewport centre.
 * Distance → mapped to blur (0–14px) and opacity (1–0.18).
 * The line in the "spotlight" zone is crystal-clear;
 * everything else is soft and dim.
 */
function SpotlightLine({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let rafId = null

    const update = () => {
      const rect      = el.getBoundingClientRect()
      const vh        = window.innerHeight
      // centre of element relative to viewport centre (0 = perfectly centred)
      const elCy      = rect.top + rect.height / 2
      const vCy       = vh / 2
      const dist      = Math.abs(elCy - vCy)           // 0 → perfectly centred
      const maxDist   = vh * 0.55                       // distance at which fully blurred

      // Normalised 0 (centre) → 1 (far away)
      const t = Math.min(dist / maxDist, 1)

      // Eased — makes the in-focus zone crisper, out-of-focus fades faster
      const tEased = t * t

      const blur    = tEased * 14          // px   0 → 14
      const opacity = 1 - tEased * 0.82   // 1.0 → 0.18
      const scale   = 1 - tEased * 0.04   // 1.0 → 0.96 (subtle scale-down)

      el.style.filter  = `blur(${blur.toFixed(2)}px)`
      el.style.opacity = opacity.toFixed(3)
      el.style.transform = `scale(${scale.toFixed(4)})`
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    // Run once on mount so initial state is correct
    update()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update,   { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={ref} className="prob__line">
      <p className="prob__text">{text}</p>
    </div>
  )
}

export default function ProblemSection() {
  return (
    <section className="prob" aria-label="Problem statement">

      {/* Spotlight lines */}
      {LINES.map((t, i) => <SpotlightLine key={i} text={t} />)}

      {/* Resolution CTA block */}
      <div className="prob__resolve">
        <div className="prob__resolve-brand">
          <Logo size="sm" />
        </div>
        <h2 className="prob__resolve-title">
          That's why we built <span className="green">Cloud Tech.</span>
        </h2>
        <p className="prob__resolve-tag">AI that actually moves the needle.</p>
        <p className="prob__resolve-body">
          Cloud Tech defines what's worth building, builds it for you, then
          trains your people to make it stick.
        </p>
        <p className="prob__resolve-body">
          Stop paying to experiment. <strong>Start paying for results.</strong>
        </p>
        <a href="#contact" className="btn-ghost">
          GET IN TOUCH <span className="arrow">›</span>
        </a>
      </div>
    </section>
  )
}
