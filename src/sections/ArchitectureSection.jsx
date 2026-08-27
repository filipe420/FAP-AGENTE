import React, { useRef, useState, useEffect } from 'react'
import './ArchitectureSection.css'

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

const LAYERS = [
  {
    id: 'experience',
    label: '01 — Interface',
    title: 'Experience Layer',
    color: '#1351B4',
    items: [
      { name: 'Kiro Chat', desc: 'Interface de conversa do agente' },
      { name: 'Steering Files', desc: 'Regras e contexto sempre ativos' },
      { name: 'Skill Invocation', desc: 'Ativação de skills especializadas' },
    ],
    description: 'O ponto de contato: o desenvolvedor digita um comando natural e o Kiro processa via sistema de steering files e skills.',
  },
  {
    id: 'agent',
    label: '02 — Agente',
    title: 'Agent Layer',
    color: '#2670E8',
    items: [
      { name: 'Skills (19)', desc: 'implementar-prototipo, buscar-bugs, sonar-triagem...' },
      { name: 'Steering Rules', desc: 'Jenkins, UCD, SIBE, SharePoint, Elasticsearch — gatilhos automáticos' },
      { name: 'Memória Institucional', desc: 'memorias/ — conhecimento acumulado entre sessões' },
      { name: 'Orchestration', desc: 'Decide contexto, ferramentas e ordem de execução' },
    ],
    description: '19 skills especializadas + steering files que definem comportamento automático por domínio. A memória institucional garante que o conhecimento do time persiste entre sessões. Cada skill sabe exatamente o que fazer e quando perguntar.',
  },
  {
    id: 'context',
    label: '03 — Contexto',
    title: 'Context Layer',
    color: '#168821',
    items: [
      { name: 'fap-backend', desc: 'Java 21 + Spring Boot — controllers, services, entities' },
      { name: 'fap-frontend', desc: 'React 17 + MUI 4 — componentes, padrões visuais' },
      { name: 'fap-agente', desc: 'Skills, templates, steering, documentação técnica' },
      { name: 'memorias/', desc: 'Conhecimento institucional acumulado — 11 domínios' },
      { name: 'CHANGELOG.json', desc: 'Versões, novidades, o que precisa configurar' },
    ],
    description: 'O código dos repositórios FAP é o contexto vivo do agente. A pasta memorias/ armazena conhecimento institucional acumulado nas sessões. Diferente de documentação estática, ele lê o estado atual do código para cada tarefa.',
  },
  {
    id: 'tools',
    label: '04 — Ferramentas',
    title: 'Tool Layer',
    color: '#856404',
    items: [
      { name: 'MCP Oracle', desc: 'SQL livre · schema FAP · packages PKG_FAP_*' },
      { name: 'MCP ALM ELM', desc: '9 tools · requisitos · exportação com imagens' },
      { name: 'MCP Jenkins', desc: '15 tools · builds · logs · testes JUnit' },
      { name: 'MCP UCD', desc: '12 tools · deploy · snapshot · rollback' },
      { name: 'MCP SharePoint', desc: '8 tools · busca semântica · PDF/Word/Excel' },
      { name: 'MCP SIBE', desc: '13 tools · benefícios · CAS 2FA · 55min session' },
      { name: 'MCP SonarQube', desc: 'Issues · triagem · métricas · regras' },
      { name: 'MCP Elasticsearch', desc: 'SSE · logs · queries DSL · índices' },
      { name: 'ALM CCM (scripts)', desc: 'ler_ccm.py · publicar_ccm.py · OSLC' },
    ],
    description: 'Cada integração é um MCP server rodando localmente. O agente escolhe a ferramenta certa para cada necessidade.',
  },
  {
    id: 'product',
    label: '05 — Produto',
    title: 'Product Layer',
    color: '#E52207',
    items: [
      { name: 'fap-backend', desc: 'API Java — 19 módulos REST' },
      { name: 'fap-frontend', desc: 'React SPA — 28 feature folders' },
      { name: 'Oracle FAP', desc: 'Schema FAP — pipeline fases 06–17' },
      { name: 'fap-gateway', desc: 'API Gateway' },
      { name: 'ALM EWM', desc: 'Requirements + Work Items' },
      { name: 'Jenkins / UCD / Sonar', desc: 'CI/CD + Qualidade' },
    ],
    description: 'O produto FAP real — o que o agente conhece, monitora e ajuda a construir.',
  },
]

export default function ArchitectureSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)
  const [activeLayer, setActiveLayer] = useState('agent')

  const active = LAYERS.find(l => l.id === activeLayer)

  return (
    <section id="architecture" className="arch section-dark" ref={sectionRef}>
      <div className="container">
        <div className={`arch__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Arquitetura
          </div>
          <h2 className="section-title">
            Cinco camadas,<br />
            <span className="accent">um sistema integrado</span>
          </h2>
          <p className="section-subtitle">
            Da interface ao produto, cada camada tem um papel preciso.
            O agente opera na interseção de todas elas — usando contexto, ferramentas e conhecimento do produto em conjunto.
          </p>
        </div>

        <div className="arch__main">
          {/* Layer list */}
          <div className="arch__layers">
            {LAYERS.map((layer, i) => (
              <button
                key={layer.id}
                className={`arch__layer-btn ${activeLayer === layer.id ? 'arch__layer-btn--active' : ''}`}
                onClick={() => setActiveLayer(layer.id)}
                style={{
                  '--layer-color': layer.color,
                  animationDelay: `${i * 0.08}s`,
                  transitionDelay: visible ? `${i * 0.08}s` : '0s',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                }}
                aria-pressed={activeLayer === layer.id}
              >
                <span className="arch__layer-num">{layer.label}</span>
                <span className="arch__layer-name">{layer.title}</span>
                <span className="arch__layer-arrow">›</span>
              </button>
            ))}
          </div>

          {/* Layer detail */}
          {active && (
            <div
              className="arch__detail"
              style={{ '--detail-color': active.color }}
              key={active.id}
            >
              <div className="arch__detail-header">
                <div className="arch__detail-tag" style={{ background: `${active.color}20`, color: active.color, borderColor: `${active.color}40` }}>
                  {active.label}
                </div>
                <h3 className="arch__detail-title">{active.title}</h3>
                <p className="arch__detail-desc">{active.description}</p>
              </div>

              <div className="arch__detail-items">
                {active.items.map((item, i) => (
                  <div key={i} className="arch__detail-item" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="arch__detail-item-dot" style={{ background: active.color }} />
                    <div>
                      <div className="arch__detail-item-name">{item.name}</div>
                      <div className="arch__detail-item-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Simplified vertical diagram for context */}
        <div className={`arch__diagram ${visible ? 'visible' : ''}`} aria-hidden="true">
          <div className="arch__diagram-title">Fluxo de execução</div>
          <div className="arch__diagram-flow">
            <div className="arch__diagram-node arch__diagram-node--user">
              👤 Desenvolvedor
            </div>
            <div className="arch__diagram-arrow">↓</div>
            <div className="arch__diagram-node arch__diagram-node--kiro">
              🤖 FAP-AGENTE
              <span>Kiro v1.6.0</span>
            </div>
            <div className="arch__diagram-split">
              <div className="arch__diagram-branch">
                <div className="arch__diagram-arrow">↓</div>
                <div className="arch__diagram-node arch__diagram-node--context">
                  📂 Contexto<br />
                  <span>repos FAP</span>
                </div>
              </div>
              <div className="arch__diagram-branch">
                <div className="arch__diagram-arrow">↓</div>
                <div className="arch__diagram-node arch__diagram-node--tools">
                  🔧 Tools MCP<br />
                  <span>75+ ferramentas</span>
                </div>
              </div>
              <div className="arch__diagram-branch">
                <div className="arch__diagram-arrow">↓</div>
                <div className="arch__diagram-node arch__diagram-node--skills">
                  ⚡ Skills<br />
                  <span>19 especializadas</span>
                </div>
              </div>
            </div>
            <div className="arch__diagram-arrow">↓</div>
            <div className="arch__diagram-node arch__diagram-node--result">
              ✅ Resultado
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
