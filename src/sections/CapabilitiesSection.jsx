import React, { useState, useRef, useEffect } from 'react'
import { CAPABILITIES, CAPABILITIES_WITH_COUNTS } from '../data/capabilities.js'
import './CapabilitiesSection.css'

function useScrollReveal(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return visible
}

function CapabilityCard({ cap, expanded, onToggle }) {
  return (
    <div
      className={`cap-card ${expanded ? 'cap-card--expanded' : ''} ${cap.tier === 'flagship' ? 'cap-card--flagship' : ''}`}
      role="article"
      aria-expanded={expanded}
    >
      {/* Header */}
      <div className="cap-card__header" onClick={onToggle} role="button" tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggle()}
        aria-label={`${expanded ? 'Recolher' : 'Expandir'} ${cap.name}`}>
        <div className="cap-card__icon-wrap">
          <CapIcon name={cap.icon} />
        </div>
        <div className="cap-card__meta">
          {cap.badge && (
            <span className="badge badge-flagship cap-card__badge">{cap.badge}</span>
          )}
          <h3 className="cap-card__title">{cap.name}</h3>
          <p className="cap-card__tagline">{cap.tagline}</p>
        </div>
        <div className="cap-card__toggle" aria-hidden="true">
          {expanded ? '−' : '+'}
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="cap-card__body">
          <div className="cap-card__problem">
            <div className="cap-card__problem-label">
              <span>⚠️</span> Problema
            </div>
            <p>{cap.problem}</p>
          </div>

          <div className="cap-card__what">
            <div className="cap-card__section-label">Como funciona</div>
            <p>{cap.what}</p>
          </div>

          {cap.flow && (
            <div className="cap-card__flow">
              <div className="cap-card__section-label">Fluxo de execução</div>
              <div className="cap-card__flow-steps">
                {cap.flow.map((step) => (
                  <div key={step.step} className="cap-card__flow-step">
                    <span className="cap-card__flow-num">{step.step}</span>
                    <div>
                      <div className="cap-card__flow-step-title">{step.label}</div>
                      <div className="cap-card__flow-step-desc">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="cap-card__io">
            <div className="cap-card__io-item">
              <div className="cap-card__section-label">Entrada</div>
              <p>{cap.input}</p>
            </div>
            <div className="cap-card__io-item">
              <div className="cap-card__section-label">Saída</div>
              <p>{cap.output}</p>
            </div>
          </div>

          <div className="cap-card__benefit">
            <div className="cap-card__benefit-icon">✨</div>
            <p>{cap.benefit}</p>
          </div>

          <div className="cap-card__footer">
            <div className="cap-card__context">
              <div className="cap-card__section-label">Contexto consultado</div>
              <div className="cap-card__context-tags">
                {cap.context.map((ctx) => (
                  <span key={ctx} className="cap-card__context-tag">{ctx}</span>
                ))}
              </div>
            </div>
            <div className="cap-card__command">
              <div className="cap-card__section-label">Exemplo de comando</div>
              <code className="cap-card__command-code">{cap.command}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CapIcon({ name }) {
  const icons = {
    Sparkles: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3z" /><path d="M5 17l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" /><path d="M20 17l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" /></svg>,
    Layout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="9" x2="9" y2="21" /></svg>,
    Bug: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2l1.88 1.88M16 2l-1.88 1.88M9 7.13v-1a3.003 3.003 0 116 0v1" /><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 014-4h4a4 4 0 014 4v3c0 3.3-2.7 6-6 6z" /><path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M20 13h-4M20.47 9C22.4 8.8 24 7.1 24 5" /></svg>,
    Wrench: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" /></svg>,
    CheckCircle2: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
    GitMerge: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M6 21V9a9 9 0 009 9" /></svg>,
    BarChart3: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
    ShieldCheck: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></svg>,
    Terminal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>,
    Rocket: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>,
    ArrowRightLeft: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 014-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 01-4 4H3" /></svg>,
    Database: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>,
    FileText: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>,
    BookOpen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" /><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" /></svg>,
    Search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
    Heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
    Zap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    Bell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>,
    Layers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>,
    Map: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></svg>,
    Calculator: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><line x1="8" y1="6" x2="16" y2="6" /><line x1="16" y1="14" x2="16" y2="18" /><path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M8 18h.01M12 18h.01" /></svg>,
    PenTool: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>,
    Ticket: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 010-6h20a3 3 0 010 6M2 9a3 3 0 000 6h20a3 3 0 000-6M2 9h20" /></svg>,
    Brain: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 017 4.5v1A2.5 2.5 0 014.5 8H4a2 2 0 000 4h.5A2.5 2.5 0 017 14.5v1A2.5 2.5 0 019.5 18h1a2.5 2.5 0 002.5-2.5v-1a2.5 2.5 0 012.5-2.5H16a2 2 0 000-4h-.5A2.5 2.5 0 0113 5.5v-1A2.5 2.5 0 0110.5 2h-1z" /><path d="M12 8v8M9 11h6" /></svg>,
  }
  return (
    <svg width="20" height="20" aria-hidden="true">
      {icons[name] || icons['Zap']}
    </svg>
  )
}

export default function CapabilitiesSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedId, setExpandedId] = useState('implementar-prototipo')
  const [search, setSearch] = useState('')
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)

  const filtered = CAPABILITIES.filter((cap) => {
    const matchCategory = activeCategory === 'all' || cap.category === activeCategory
    const matchSearch = !search ||
      cap.name.toLowerCase().includes(search.toLowerCase()) ||
      cap.tagline.toLowerCase().includes(search.toLowerCase()) ||
      cap.problem.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  const handleToggle = (id) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  return (
    <section id="capabilities" className="caps section-light" ref={sectionRef}>
      <div className="container">
        <div className={`caps__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Capacidades
          </div>
          <h2 className="section-title section-title-dark">
            {CAPABILITIES.length} capacidades,<br />
            <span className="accent">uma única interface</span>
          </h2>
          <p className="section-subtitle section-subtitle-dark">
            Cada capacidade foi construída para um problema real do time FAP.
            Clique em qualquer uma para ver o fluxo completo, contexto consultado e benefício.
          </p>
        </div>

        {/* Search */}
        <div className={`caps__search-bar ${visible ? 'visible' : ''}`}>
          <div className="caps__search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="caps__search-icon" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="caps__search-input"
              placeholder="Buscar capacidade..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar capacidade"
            />
          </div>
        </div>

        {/* Categories */}
        <div className={`caps__categories ${visible ? 'visible' : ''}`} role="tablist" aria-label="Filtrar por categoria">
          {CAPABILITIES_WITH_COUNTS.map((cat) => (
            <button
              key={cat.id}
              className={`caps__category ${activeCategory === cat.id ? 'caps__category--active' : ''}`}
              onClick={() => { setActiveCategory(cat.id); setSearch('') }}
              role="tab"
              aria-selected={activeCategory === cat.id}
            >
              {cat.label}
              <span className="caps__category-count">{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="caps__grid" role="list">
          {filtered.length === 0 && (
            <div className="caps__empty">
              Nenhuma capacidade encontrada para "{search}"
            </div>
          )}
          {filtered.map((cap) => (
            <CapabilityCard
              key={cap.id}
              cap={cap}
              expanded={expandedId === cap.id}
              onToggle={() => handleToggle(cap.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
