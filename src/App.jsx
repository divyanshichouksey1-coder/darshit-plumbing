import { useState } from 'react'
import EmergencyBanner from './components/EmergencyBanner'
import Hero from './components/Hero'
import ServicesPortfolio from './components/ServicesPortfolio'
import TrustBar from './components/TrustBar'
import BookingWizard from './components/BookingWizard'
import StatusWidget from './components/StatusWidget'
import LocationMap from './components/LocationMap'
import ContactHub from './components/ContactHub'
import Navbar from './components/Navbar'

function App() {
  const [showBookingWizard, setShowBookingWizard] = useState(false)

  return (
    <div className="min-h-screen bg-crisp-white">
      <EmergencyBanner />
      <Navbar onRequestQuote={() => setShowBookingWizard(true)} />
      <Hero onRequestQuote={() => setShowBookingWizard(true)} />
      <StatusWidget />
      <ServicesPortfolio />
      <TrustBar />
      <LocationMap />
      <ContactHub />
      {showBookingWizard && (
        <BookingWizard onClose={() => setShowBookingWizard(false)} />
      )}
    </div>
  )
}

export default App

