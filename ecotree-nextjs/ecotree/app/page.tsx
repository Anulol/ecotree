import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero   from '@/components/sections/Hero'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* S5–S16 components will be added here one by one */}
      </main>
      <Footer />
    </>
  )
}
