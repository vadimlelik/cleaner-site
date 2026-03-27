import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Prices from '@/components/Prices'
import BeforeAfter from '@/components/BeforeAfter'
import HowItWorksAndReviews from '@/components/HowItWorksAndReviews'
import ContactAndFooter from '@/components/ContactAndFooter'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Prices />
      <BeforeAfter />
      <HowItWorksAndReviews />
      <ContactAndFooter />
    </main>
  )
}
