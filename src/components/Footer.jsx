import Logo from './Logo'
import './Footer.css'

const SOCIAL = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/amanuel-gebregergs62127',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    name: 'X / Twitter',
    href: 'https://twitter.com/Amanuel621',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/YOUR_HANDLE',   // placeholder
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@growth-n21',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#050505"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <a href="#hero" className="foot__logo" aria-label="Cloud Tech home">
            <Logo />
          </a>
          <p className="foot__tagline">AI that actually moves the needle.</p>
          <a href="mailto:amanuel62127@gmail.com" className="foot__email">
            amanuel62127@gmail.com
          </a>
        </div>

        <div className="foot__cols">
          <nav className="foot__col" aria-label="Explore">
            <h3 className="foot__col-h">Explore</h3>
            <ul role="list">
              <li><a href="#services">Services</a></li>
              <li><a href="#team">Team</a></li>
              <li><a href="#contact">Case Studies</a></li>
              <li><a href="#contact">Get in Touch</a></li>
            </ul>
          </nav>

          <nav className="foot__col" aria-label="Social media">
            <h3 className="foot__col-h">Follow Us</h3>
            <ul role="list">
              {SOCIAL.map(s => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="foot__social-link">
                    <span className="foot__social-icon">{s.icon}</span>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="foot__bottom">
        <p className="foot__copy">© {new Date().getFullYear()} Cloud Tech. All rights reserved.</p>
        <div className="foot__legal">
          <a href="#">Terms &amp; Conditions</a>
          <span aria-hidden="true">|</span>
          <a href="#">Privacy Policy</a>
          <span aria-hidden="true">|</span>
          <a href="mailto:amanuel62127@gmail.com">Contact</a>
        </div>
      </div>
    </footer>
  )
}
