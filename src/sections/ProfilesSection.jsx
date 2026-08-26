import React, { useRef, useState, useEffect } from 'react'
import { PROFILES } from '../data/integrations.js'
import './ProfilesSection.css'

function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return visible
}

function ProfileIcon({ id }) {
  const icons = {
    backend: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>,
    frontend: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
    fullstack: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
    analyst: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" /></svg>,
    qa: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>,
    lead: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>,
  }
  return <svg width="22" height="22" aria-hidden="true">{icons[id]}</svg>
}

export default function ProfilesSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)
  const [activeProfile, setActiveProfile] = useState('fullstack')

  const profile = PROFILES.find(p => p.id === activeProfile)

  return (
    <section id="profiles" className="profiles section-dark-2" ref={sectionRef}>
      <div className="container">
        <div className={`profiles__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Perfis
          </div>
          <h2 className="section-title">
            Personalizado para<br />
            <span className="accent">cada perfil do time</span>
          </h2>
          <p className="section-subtitle">
            O onboarding configura o ambiente e os comandos disponíveis de acordo com o perfil
            — sem sobrecarga de funcionalidades que não são do seu domínio.
          </p>
        </div>

        <div className="profiles__layout">
          {/* Profile selector */}
          <div className="profiles__selector">
            {PROFILES.map((p, i) => (
              <button
                key={p.id}
                className={`profiles__tab ${activeProfile === p.id ? 'profiles__tab--active' : ''}`}
                onClick={() => setActiveProfile(p.id)}
                style={{
                  '--p-color': p.color,
                  transitionDelay: visible ? `${i * 0.07}s` : '0s',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                }}
                aria-pressed={activeProfile === p.id}
              >
                <span className="profiles__tab-number">{p.number}</span>
                <div className="profiles__tab-icon" style={{ color: p.color }}>
                  <ProfileIcon id={p.id} />
                </div>
                <span className="profiles__tab-label">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Profile detail */}
          {profile && (
            <div className="profiles__detail" key={profile.id} style={{ '--p-color': profile.color }}>
              <div className="profiles__detail-header">
                <div className="profiles__detail-icon">
                  <ProfileIcon id={profile.id} />
                </div>
                <div>
                  <div className="profiles__detail-number">Perfil {profile.number}</div>
                  <h3 className="profiles__detail-name">{profile.label}</h3>
                  <p className="profiles__detail-command">{profile.command}</p>
                </div>
              </div>

              <div className="profiles__detail-body">
                {/* Highlights */}
                <div className="profiles__detail-section">
                  <div className="profiles__detail-section-label">Capacidades principais</div>
                  <ul className="profiles__highlights">
                    {profile.highlights.map((h) => (
                      <li key={h} className="profiles__highlight">
                        <span className="profiles__highlight-dot" style={{ background: profile.color }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prereqs */}
                <div className="profiles__detail-section">
                  <div className="profiles__detail-section-label">Pré-requisitos verificados pelo wizard</div>
                  <div className="profiles__prereqs">
                    {profile.prereqs.map((req) => (
                      <span key={req} className="profiles__prereq">
                        <span style={{ color: profile.color }}>✓</span> {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Onboarding command */}
                <div className="profiles__onboarding-cta">
                  <div className="profiles__onboarding-text">
                    Configure o ambiente completo para este perfil com um único comando:
                  </div>
                  <code className="profiles__onboarding-cmd">olá fap-agente</code>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
