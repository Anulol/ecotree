import Navbar          from '@/components/Navbar'
import Footer          from '@/components/Footer'
import Hero            from '@/components/sections/Hero'
import ImpactBar       from '@/components/sections/ImpactBar'
import HowItWorks      from '@/components/sections/HowItWorks'
import ThreeVerticals  from '@/components/sections/ThreeVerticals'
import AIVerification  from '@/components/sections/AIVerification'
import CSRSection      from '@/components/sections/CSRSection'
import FounderStory    from '@/components/sections/FounderStory'
import Testimonials    from '@/components/sections/Testimonials'
import FinalCTA        from '@/components/sections/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ImpactBar />
        <HowItWorks />
        <ThreeVerticals />
        <AIVerification />
        <CSRSection />
        <FounderStory />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
