import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import OfferBanner from '../components/OfferBanner'
import Products from '../components/Products'
import TrustSection from '../components/TrustSection'
import OrderForm from '../components/OrderForm'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <OfferBanner />
      <Hero />
      <TrustSection />
      <Products />
      <OrderForm />
      <Footer />
    </div>
  )
}
