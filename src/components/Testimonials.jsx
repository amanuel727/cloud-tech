import { useReveal } from '../hooks/useReveal'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    parts: [
      "Working with Cloud Tech completely changed how our team operates. ",
      "They mapped our entire workflow in the first week and had a working AI prototype running within three weeks.",
      " The time we've saved on reporting alone paid for the engagement.",
    ],
    hi: 1, name: "Sara M.", co: "HEAD OF OPS · FINTECH STARTUP",
  },
  {
    parts: [
      "I was skeptical — we'd tried AI tools before and nothing stuck. ",
      "Cloud Tech didn't just build the solution, they trained every person on our team and stayed until it was second nature.",
      " Six months later, we still use it every single day.",
    ],
    hi: 1, name: "Daniel K.", co: "COO · E-COMMERCE BRAND",
  },
]

const STATS = [
  { v: "3x",    l: "average productivity lift reported by clients" },
  { v: "< 4wk", l: "from first call to working pilot" },
  { v: "12+",   l: "industries we've built AI workflows for" },
  { v: "94%",   l: "client retention after first engagement" },
]

export default function Testimonials() {
  const headRef  = useReveal()
  const gridRef  = useReveal('d1')
  const statsRef = useReveal('d2')

  return (
    <section className="testi" aria-label="Testimonials">
      <h2 className="testi__heading reveal" ref={headRef}>
        Don't just take our <span className="green">word for it…</span>
      </h2>

      <div className="testi__grid reveal" ref={gridRef}>
        {TESTIMONIALS.map((t, i) => (
          <figure key={i} className="testi__card">
            <div className="testi__stars" aria-label="5 stars">
              {[...Array(5)].map((_, s) => (
                <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#0CC481">
                  <path d="M7 1l1.5 3.1L12 4.6l-2.5 2.4.6 3.4L7 8.8l-3.1 1.6.6-3.4L2 4.6l3.5-.5z"/>
                </svg>
              ))}
            </div>
            <blockquote className="testi__quote">
              {t.parts.map((p, j) =>
                j === t.hi
                  ? <span key={j} className="testi__hi">{p}</span>
                  : p
              )}
            </blockquote>
            <figcaption className="testi__cap">
              <p className="testi__name">{t.name}</p>
              <p className="testi__co">{t.co}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dl className="stats reveal" ref={statsRef}>
        {STATS.map((s, i) => (
          <div key={i} className="stat">
            <dt className="stat__v">{s.v}</dt>
            <dd className="stat__l">{s.l}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
