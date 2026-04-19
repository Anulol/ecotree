import Navbar          from '@/components/Navbar'
import Footer          from '@/components/Footer'
import Hero            from '@/components/sections/Hero'
import ImpactBar       from '@/components/sections/ImpactBar'
import AIVerification  from '@/components/sections/AIVerification'
import ThreeVerticals  from '@/components/sections/ThreeVerticals'
import FinalCTA        from '@/components/sections/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ImpactBar />
        <ThreeVerticals />
        <AIVerification />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
