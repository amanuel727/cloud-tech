import './LogoMarquee.css'

const LOGOS = [
  { name: 'Sydney Roosters',  w: 110, content: <><circle cx="18" cy="18" r="14" stroke="white" strokeWidth="1.5" fill="none"/><text x="36" y="23" fontFamily="Poppins,sans-serif" fontSize="13" fontWeight="600" fill="white">ROOSTERS</text></> },
  { name: 'BarkBox',          w: 110, content: <text x="0"  y="26" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="700" fill="white">BARK<tspan fontWeight="300">BOX</tspan></text> },
  { name: 'Milwaukee Bucks',  w: 155, content: <text x="0"  y="24" fontFamily="Poppins,sans-serif" fontSize="14" fontWeight="600" fill="white">MILWAUKEE BUCKS</text> },
  { name: 'Citation',         w: 115, content: <><circle cx="12" cy="18" r="9" stroke="white" strokeWidth="2" fill="none"/><circle cx="12" cy="18" r="3.5" fill="white"/><text x="28" y="24" fontFamily="Poppins,sans-serif" fontSize="15" fontWeight="400" fill="white">Citation</text></> },
  { name: 'DentOps',          w: 120, content: <><polygon points="9,4 21,4 27,18 21,32 9,32 3,18" stroke="white" strokeWidth="1.5" fill="none"/><text x="34" y="22" fontFamily="Poppins,sans-serif" fontSize="13" fontWeight="600" fill="white">DENT OPS</text></> },
  { name: 'Asmuss',           w: 120, content: <><polygon points="14,4 26,4 32,14 26,24 14,24 8,14" fill="white"/><text x="40" y="24" fontFamily="Poppins,sans-serif" fontSize="14" fontWeight="700" fill="white">ASMUSS</text></> },
]

// Duplicate for seamless loop
const DOUBLED = [...LOGOS, ...LOGOS]

export default function LogoMarquee() {
  return (
    <div className="marquee-section">
      <p className="marquee-label">TRUSTED BY NEXT-GEN STARTUPS TO ESTABLISHED ENTERPRISES</p>
      <div className="marquee-outer" aria-hidden="true">
        <div className="marquee-fade marquee-fade--l" />
        <div className="marquee-fade marquee-fade--r" />
        <div className="marquee-track">
          {DOUBLED.map((logo, i) => (
            <div key={i} className="marquee-item" title={logo.name}>
              <svg viewBox={`0 0 ${logo.w} 36`} height="32" xmlns="http://www.w3.org/2000/svg">
                {logo.content}
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
