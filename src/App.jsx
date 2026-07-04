import './styles/globals.css'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import LogoMarquee  from './components/LogoMarquee'
import ProblemSection from './components/ProblemSection'
import Services     from './components/Services'
import Testimonials from './components/Testimonials'
import CaseStudies  from './components/CaseStudies'
import FAQ          from './components/FAQ'
import CTASection   from './components/CTASection'
import Footer       from './components/Footer'

export default function App() {
  return (
    <>
      {/* Animated grain texture overlay */}
      <div className="grain" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <LogoMarquee />
        <ProblemSection />
        <Services />
        <Testimonials />
        <CaseStudies />
        <FAQ />
        <CTASection />
      </main>

      <Footer />
    </>
  )
}
