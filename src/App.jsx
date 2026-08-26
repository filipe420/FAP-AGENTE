import React, { useState, useEffect } from 'react'
import Nav from './components/Nav/Nav.jsx'
import HeroSection from './sections/HeroSection.jsx'
import HowItWorksSection from './sections/HowItWorksSection.jsx'
import CapabilitiesSection from './sections/CapabilitiesSection.jsx'
import ArchitectureSection from './sections/ArchitectureSection.jsx'
import IntegrationsSection from './sections/IntegrationsSection.jsx'
import ProfilesSection from './sections/ProfilesSection.jsx'
import BeforeAfterSection from './sections/BeforeAfterSection.jsx'
import OnboardingSection from './sections/OnboardingSection.jsx'
import Footer from './components/Footer/Footer.jsx'
import './styles/app.css'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Nav activeSection={activeSection} />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <CapabilitiesSection />
        <ArchitectureSection />
        <IntegrationsSection />
        <ProfilesSection />
        <BeforeAfterSection />
        <OnboardingSection />
      </main>
      <Footer />
    </div>
  )
}
