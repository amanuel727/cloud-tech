import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const h1Ref  = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const t1 = setTimeout(() => h1Ref.current?.classList.add('in'),  80)
    const t2 = setTimeout(() => subRef.current?.classList.add('in'), 280)
    const t3 = setTimeout(() => ctaRef.current?.classList.add('in'), 460)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <section className="hero" id="hero" aria-label="Hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="hero__inner">
        <h1 className="hero__h1 hero-enter" ref={h1Ref}>
          We don't just talk <span className="green">AI.</span><br />
          We <span className="green">deliver</span> it.
        </h1>
        <p className="hero__sub hero-enter" ref={subRef}>
          We help companies identify AI opportunities that will actually transform
          their business, then we build it, deploy it, and train your team to use it.
        </p>
        <a href="#contact" className="btn-ghost hero-enter hero__cta" ref={ctaRef}>
          GET IN TOUCH <span className="arrow">›</span>
        </a>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-dot" />
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
