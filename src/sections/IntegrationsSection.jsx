import React, { useRef, useState, useEffect } from 'react'
import { INTEGRATIONS } from '../data/integrations.js'
import './IntegrationsSection.css'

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

const STATUS_LABEL = {
  'configured-by-wizard': { label: 'Configurado pelo wizard', color: 'var(--color-success-text)', bg: 'var(--color-success-bg)' },
  'token-required': { label: 'Requer token manual', color: 'var(--color-warning-text)', bg: 'var(--color-warning-bg)' },
  'interactive-auth': { label: 'Autenticação interativa', color: 'var(--color-info-text)', bg: 'var(--color-info-bg)' },
}

export default function IntegrationsSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)
  const [activeId, setActiveId] = useState('oracle')

  const active = INTEGRATIONS.find(i => i.id === activeId)

  return (
    <section id="integrations" className="integ section-white" ref={sectionRef}>
      <div className="container">
        <div className={`integ__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Integrações
          </div>
          <h2 className="section-title section-title-dark">
            8 sistemas conectados,<br />
            <span className="accent">um único chat</span>
          </h2>
          <p className="section-subtitle section-subtitle-dark">
            Cada integração é um MCP server rodando localmente na máquina do desenvolvedor.
            Sem proxies, sem envio de dados para fora da rede Prevnet.
          </p>
        </div>

        {/* Integration grid */}
        <div className="integ__grid">
          {INTEGRATIONS.map((integ, i) => (
            <button
              key={integ.id}
              className={`integ__card ${activeId === integ.id ? 'integ__card--active' : ''}`}
              style={{
                '--integ-color': integ.color,
                transitionDelay: visible ? `${i * 0.06}s` : '0s',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
              }}
              onClick={() => setActiveId(integ.id)}
              aria-pressed={activeId === integ.id}
            >
              <div className="integ__card-name">{integ.shortName}</div>
              <div className="integ__card-count">{integ.tools.length} recursos</div>
            </button>
          ))}
        </div>

        {/* Detail */}
        {active && (
          <div className="integ__detail" key={active.id}>
            <div className="integ__detail-left">
              <div className="integ__detail-header">
                <div
                  className="integ__detail-badge"
                  style={{ background: `${active.color}15`, color: active.color, borderColor: `${active.color}30` }}
                >
                  {active.shortName}
                </div>
                <h3 className="integ__detail-title">{active.name}</h3>
                <p className="integ__detail-desc">{active.description}</p>
              </div>

              <div className="integ__detail-meta">
                <div className="integ__detail-meta-item">
                  <div className="integ__detail-meta-label">Servidor MCP</div>
                  <code className="integ__detail-meta-value">{active.server}</code>
                </div>
                <div className="integ__detail-meta-item">
                  <div className="integ__detail-meta-label">Endpoint</div>
                  <code className="integ__detail-meta-value">{active.details}</code>
                </div>
                <div className="integ__detail-meta-item">
                  <div className="integ__detail-meta-label">Configuração</div>
                  <span
                    className="integ__status-badge"
                    style={{ color: STATUS_LABEL[active.status].color, background: STATUS_LABEL[active.status].bg }}
                  >
                    {STATUS_LABEL[active.status].label}
                  </span>
                </div>
              </div>
            </div>

            <div className="integ__detail-right">
              <div className="integ__detail-tools-label">Recursos disponíveis</div>
              <ul className="integ__detail-tools">
                {active.tools.map((tool) => (
                  <li key={tool} className="integ__detail-tool">
                    <span
                      className="integ__detail-tool-dot"
                      style={{ background: active.color }}
                    />
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Summary bar */}
        <div className={`integ__summary ${visible ? 'visible' : ''}`}>
          <div className="integ__summary-item">
            <span className="integ__summary-value">63+</span>
            <span className="integ__summary-label">tools MCP total</span>
          </div>
          <div className="integ__summary-sep" />
          <div className="integ__summary-item">
            <span className="integ__summary-value">8</span>
            <span className="integ__summary-label">sistemas integrados</span>
          </div>
          <div className="integ__summary-sep" />
          <div className="integ__summary-item">
            <span className="integ__summary-value">4</span>
            <span className="integ__summary-label">pacotes Python inclusos</span>
          </div>
          <div className="integ__summary-sep" />
          <div className="integ__summary-item">
            <span className="integ__summary-value">0</span>
            <span className="integ__summary-label">dados enviados para fora da rede</span>
          </div>
        </div>
      </div>
    </section>
  )
}
