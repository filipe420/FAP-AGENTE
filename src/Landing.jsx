import React, { useEffect } from 'react'
import HeroSection from './sections/HeroSection.jsx'
import HowItWorksSection from './sections/HowItWorksSection.jsx'
import CapabilitiesSection from './sections/CapabilitiesSection.jsx'
import ArchitectureSection from './sections/ArchitectureSection.jsx'
import IntegrationsSection from './sections/IntegrationsSection.jsx'
import ProfilesSection from './sections/ProfilesSection.jsx'
import BeforeAfterSection from './sections/BeforeAfterSection.jsx'
import OnboardingSection from './sections/OnboardingSection.jsx'

// Página de apresentação (as mesmas seções de antes, agora na rota "/").
export default function Landing({ onSection }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [onSection])

  return (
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
  )
}
