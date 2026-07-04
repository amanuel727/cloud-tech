import { useState, useEffect, useTransition } from 'react'
import Logo from './Logo'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [, startTransition]     = useTransition()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const toggle = () => startTransition(() => setMenuOpen(o => !o))
  const close  = () => startTransition(() => setMenuOpen(false))

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`} role="navigation" aria-label="Main navigation">
      <a href="#hero" className="nav__brand" aria-label="Cloud Tech home">
        <Logo />
      </a>

      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`} role="list">
        <li><a href="#services" className="nav__link" onClick={close}>Services</a></li>
        <li><a href="#team"     className="nav__link" onClick={close}>Team</a></li>
        <li>
          <a href="#contact" className="nav__cta" onClick={close}>
            GET IN TOUCH <span className="arrow" aria-hidden="true">›</span>
          </a>
        </li>
      </ul>

      <button
        className={`nav__burger ${menuOpen ? 'nav__burger--x' : ''}`}
        onClick={toggle}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
