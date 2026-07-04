# Cloud Tech
**React 19 + Vite 8** — marketing site for Cloud Tech, an AI consulting studio.

## Quick start
```bash
npm install
npm run dev        # → http://localhost:3000
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Deploy to Netlify
The repo includes `netlify.toml` (build command `npm run build`, publish `dist`, SPA redirect).

- **Git-based:** push this folder to a Git repo, then in Netlify choose "Import from Git" — settings are picked up automatically.
- **CLI:** `npm i -g netlify-cli && netlify deploy --prod` from this folder.
- **Drag & drop:** run `npm run build`, then drop the `dist/` folder onto app.netlify.com/drop.

## Stack
| Package | Version |
|---|---|
| react | 19.2.7 |
| react-dom | 19.2.7 |
| vite | 8.x |
| @vitejs/plugin-react | 6.x |

## React 19 features used
| Feature | Where |
|---|---|
| `useActionState` | `CTASection` — contact form async action |
| `<form action={fn}>` | `CTASection` — native form action (no onSubmit) |
| `useTransition` | `Navbar` (menu toggle), `FAQ` (accordion open/close) |
| Ref as plain prop | All components — no `forwardRef` wrapper needed |
| `createRoot` only | `main.jsx` — legacy `ReactDOM.render` removed |

## Project structure
```
src/
├── main.jsx                  # React 19 createRoot entry
├── App.jsx                   # Root — composes all sections
├── styles/
│   └── globals.css           # Design tokens, grain, reveal, marquee, logo
├── hooks/
│   └── useReveal.js          # IntersectionObserver scroll-reveal hook
└── components/
    ├── Logo          Cloud Tech SVG cloud mark + wordmark
    ├── Navbar        sticky nav, frosted glass on scroll, mobile hamburger
    ├── Hero          full-height, solid background, subtle grid texture
    ├── LogoMarquee   infinite CSS marquee, edge-faded, pauses on hover
    ├── ProblemSection scroll-triggered line reveals, solid dark-green CTA block
    ├── Services      3-step cards (Identify/Develop/Adopt), dot-grid deco
    ├── Testimonials  2-col quotes w/ green highlights, stats strip
    ├── CaseStudies   3-col cards with hover lift
    ├── FAQ           useTransition accordion, CSS --h custom property height
    └── CTASection    useActionState form, solid dark-green panel
    └── Footer        Cloud Tech logo, nav/social cols, copyright
```

## Design tokens (CSS variables)
```css
--green:         #0CC481   /* brand accent */
--bg:            #050505   /* main background */
--bg-pitch:      #020202   /* problem section */
--bg-dark-green: #081412   /* CTA / resolve panels (solid) */
--bg-card:       #0c1a18   /* step cards (solid) */
```
