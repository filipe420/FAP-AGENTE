import React, { useEffect, useRef, useState } from 'react'
import './HeroSection.css'

const TERMINAL_LINES = [
  { delay: 0, type: 'prompt', text: 'olá fap-agente' },
  { delay: 600, type: 'agent', text: '👋 Olá! Sou o FAP-AGENTE.' },
  { delay: 1000, type: 'agent', text: 'Conheço profundamente o sistema FAP:' },
  { delay: 1400, type: 'info', text: '  ↳ fap-backend     Java 21 + Spring Boot 3.2.0' },
  { delay: 1700, type: 'info', text: '  ↳ fap-frontend    React 17 + Material-UI 4.12.3' },
  { delay: 2000, type: 'info', text: '  ↳ Banco Oracle    schema FAP (11 packages PKG_FAP_*)' },
  { delay: 2300, type: 'info', text: '  ↳ ALM CCM/ELM     IBM EWM · PA FAP' },
  { delay: 2600, type: 'info', text: '  ↳ Jenkins         www-ci.prevnet · MPS/FAP' },
  { delay: 2900, type: 'info', text: '  ↳ UCD             ucd.prevnet · fap-backend, fap-frontend' },
  { delay: 3300, type: 'prompt', text: 'implementar protótipo fap-certifica-prototipo' },
  { delay: 3800, type: 'success', text: '✓ Analisando protótipo...' },
  { delay: 4100, type: 'success', text: '✓ Backend: 5 arquivos a criar, 2 a modificar' },
  { delay: 4400, type: 'success', text: '✓ Frontend: componentes, service, rota' },
  { delay: 4700, type: 'success', text: '✓ Banco: tabela TB_VALIDACAO_CERTIFICA mapeada' },
  { delay: 5100, type: 'agent', text: '📋 Relatório de impacto pronto. Confirma? (ok)' },
  { delay: 5500, type: 'prompt', text: 'ok' },
  { delay: 5900, type: 'success', text: '⚙️  Implementando backend...' },
  { delay: 6300, type: 'success', text: '⚙️  Implementando frontend...' },
  { delay: 6700, type: 'success', text: '🧪  Criando testes (cobertura 84%)...' },
  { delay: 7100, type: 'success', text: '🔍  Sonar: 0 CRITICAL, 0 BLOCKER — ✅' },
  { delay: 7500, type: 'agent', text: '✅ Implementação concluída. PR pronto para revisão.' },
]

const STATS = [
  { value: '19', label: 'skills especializadas' },
  { value: '9', label: 'integrações ativas' },
  { value: '75+', label: 'tools MCP' },
  { value: '1', label: 'comando para começar' },
]

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState([])
  const [isAnimating, setIsAnimating] = useState(true)
  const terminalRef = useRef(null)

  useEffect(() => {
    const timers = TERMINAL_LINES.map((line, idx) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, { ...line, idx }])
        // Auto-scroll terminal
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
      }, line.delay)
    )

    const endTimer = setTimeout(() => setIsAnimating(false), TERMINAL_LINES[TERMINAL_LINES.length - 1].delay + 800)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(endTimer)
    }
  }, [])

  return (
    <section id="home" className="hero section-dark">
      {/* Background grid */}
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__gradient" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Left: Text */}
        <div className="hero__content">
          <div className="hero__badge animate-fade-in-up">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>FAP-AGENTE v1.6.0 — Dataprev</span>
          </div>

          <h1 className="hero__title animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            O assistente que
            <br />
            <span className="hero__title-accent">conhece o FAP</span>
            <br />
            de ponta a ponta
          </h1>

          <p className="hero__subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Não é um chatbot genérico. O FAP-AGENTE conhece a arquitetura, o código,
            o banco de dados, os padrões e todas as integrações do sistema FAP —
            e usa esse conhecimento para acelerar cada tarefa do time.
          </p>

          <div className="hero__actions animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => document.getElementById('onboarding')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              Começar agora
            </button>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver como funciona
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          {/* Stats */}
          <div className="hero__stats animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {STATS.map((stat, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Terminal */}
        <div className="hero__terminal-wrapper animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="hero__terminal" role="region" aria-label="Demonstração do FAP-AGENTE">
            {/* Terminal header */}
            <div className="hero__terminal-header" aria-hidden="true">
              <div className="hero__terminal-dots">
                <span style={{ background: '#FF5F56' }} />
                <span style={{ background: '#FFBD2E' }} />
                <span style={{ background: '#27C93F' }} />
              </div>
              <span className="hero__terminal-title">FAP-AGENTE — Kiro</span>
              <div className="hero__terminal-status">
                <span className={`hero__terminal-status-dot ${isAnimating ? 'hero__terminal-status-dot--active' : ''}`} />
                {isAnimating ? 'executando' : 'pronto'}
              </div>
            </div>

            {/* Terminal body */}
            <div className="hero__terminal-body" ref={terminalRef}>
              {visibleLines.map((line) => (
                <div
                  key={line.idx}
                  className={`hero__terminal-line hero__terminal-line--${line.type}`}
                  style={{ animation: `fadeInUp 0.2s ease forwards` }}
                >
                  {line.type === 'prompt' && (
                    <>
                      <span className="hero__terminal-prompt">❯</span>
                      <span>{line.text}</span>
                    </>
                  )}
                  {line.type !== 'prompt' && (
                    <span>{line.text}</span>
                  )}
                </div>
              ))}
              {isAnimating && (
                <div className="hero__terminal-cursor" aria-hidden="true">▋</div>
              )}
            </div>
          </div>

          {/* Context pills */}
          <div className="hero__context-pills" aria-label="Contextos que o agente conhece">
            {['fap-backend', 'fap-frontend', 'Oracle FAP', 'ALM EWM', 'Jenkins', 'UCD', 'SharePoint', 'SIBE', 'Elasticsearch', 'Memória'].map((pill) => (
              <span key={pill} className="hero__context-pill">{pill}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>role para explorar</span>
      </div>
    </section>
  )
}
