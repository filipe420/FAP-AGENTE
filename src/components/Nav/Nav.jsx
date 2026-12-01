import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { VERSAO } from '../../data/guia/novidades.js'
import './Nav.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Início' },
  { id: 'how-it-works', label: 'Como funciona' },
  { id: 'capabilities', label: 'Capacidades' },
  { id: 'architecture', label: 'Arquitetura' },
  { id: 'integrations', label: 'Integrações' },
  { id: 'profiles', label: 'Perfis' },
  { id: 'onboarding', label: 'Início rápido' },
  { id: 'guia', label: 'Guia', rota: '/guia' },
]

export default function Nav({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Seções da página de apresentação: se estiver no guia, volta para "/" e rola até a seção.
  const scrollTo = (id) => {
    setMobileOpen(false)
    const item = NAV_ITEMS.find((i) => i.id === id)
    if (item?.rota) {
      navigate(item.rota)
      return
    }
    const rolar = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    if (pathname !== '/') {
      navigate('/')
      setTimeout(rolar, 80)
    } else {
      rolar()
    }
  }

  return (
    <nav
      className={`nav ${scrolled ? 'nav--scrolled' : ''} ${mobileOpen ? 'nav--open' : ''}`}
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="container nav__inner">
        {/* Logo */}
        <button
          className="nav__logo"
          onClick={() => scrollTo('home')}
          aria-label="Ir para o início"
        >
          <span className="nav__logo-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="7" fill="#1351B4" />
              <path d="M7 14C7 10.134 10.134 7 14 7V7C17.866 7 21 10.134 21 14V14C21 17.866 17.866 21 14 21V21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="14" cy="14" r="3" fill="white" />
              <path d="M14 17V21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="10" cy="20" r="1.5" fill="#50FA7B" />
            </svg>
          </span>
          <span className="nav__logo-text">
            FAP<span className="nav__logo-accent">-AGENTE</span>
          </span>
          <span className="nav__logo-version">v{VERSAO}</span>
        </button>

        {/* Desktop Links */}
        <ul className="nav__links" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                className={`nav__link ${activeSection === item.id ? 'nav__link--active' : ''}`}
                onClick={() => scrollTo(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav__actions">
          <button
            className="btn btn-primary nav__cta"
            onClick={() => scrollTo('onboarding')}
          >
            Começar agora
          </button>

          {/* Mobile toggle */}
          <button
            className="nav__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="nav__mobile">
          <ul role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  className={`nav__mobile-link ${activeSection === item.id ? 'nav__mobile-link--active' : ''}`}
                  onClick={() => scrollTo(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                className="btn btn-primary nav__mobile-cta"
                onClick={() => scrollTo('onboarding')}
              >
                Começar agora
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
