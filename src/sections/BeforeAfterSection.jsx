import React, { useRef, useState, useEffect } from 'react'
import './BeforeAfterSection.css'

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

const SCENARIOS = [
  {
    id: 'implement',
    label: 'Implementar funcionalidade',
    before: {
      title: 'Sem o FAP-AGENTE',
      steps: [
        { label: 'Ler o IB no ALM CCM', cost: 'Abre browser, navega até o work item' },
        { label: 'Ler spec relacionada no ELM', cost: 'Outro sistema, outra busca' },
        { label: 'Entender o backend existente', cost: 'Navegar em controllers, services, entities' },
        { label: 'Entender o frontend existente', cost: 'Navegar em componentes e Routes/' },
        { label: 'Consultar o banco Oracle', cost: 'SQL Developer, credenciais, query manual' },
        { label: 'Decidir o que criar/modificar', cost: 'Mental map de todos os arquivos' },
        { label: 'Implementar backend', cost: 'Controller, Service, Repository, DTO' },
        { label: 'Implementar frontend', cost: 'Componente, model.js, service, rota' },
        { label: 'Criar testes', cost: 'Setup de mocks, cenários, asserts' },
        { label: 'Verificar Sonar', cost: 'Abrir SonarQube, filtrar por arquivos novos' },
        { label: 'Corrigir issues encontrados', cost: 'Volta ao código, itera' },
      ],
    },
    after: {
      title: 'Com o FAP-AGENTE',
      steps: [
        { label: 'Descrever o objetivo', cost: '"implementar protótipo fap-certifica-prototipo"' },
        { label: 'Revisar relatório de impacto', cost: 'Agente já leu IB, backend, frontend, banco' },
        { label: 'Confirmar', cost: '"ok" — uma palavra' },
        { label: 'Aguardar', cost: 'Agente implementa BE + FE + testes + verifica Sonar' },
        { label: 'Revisar e criar PR', cost: 'Código de produção pronto' },
      ],
    },
  },
  {
    id: 'diagnose',
    label: 'Diagnosticar falha de build',
    before: {
      title: 'Sem o FAP-AGENTE',
      steps: [
        { label: 'Abrir Jenkins no browser', cost: 'VPN + login + navegar até o job' },
        { label: 'Encontrar o build que falhou', cost: 'Listar builds, identificar o número' },
        { label: 'Abrir log do console', cost: 'Arquivo enorme de texto' },
        { label: 'Rolar até encontrar o erro', cost: 'Ctrl+F + paciência' },
        { label: 'Identificar o stage com problema', cost: 'Ler o pipeline declarativo' },
        { label: 'Abrir relatório de testes', cost: 'Outra aba, outro XML de Surefire' },
        { label: 'Identificar os testes que falharam', cost: 'Filtrar manualmente' },
        { label: 'Correlacionar com o código', cost: 'Abrir IDE, localizar a classe' },
      ],
    },
    after: {
      title: 'Com o FAP-AGENTE',
      steps: [
        { label: 'Perguntar o que aconteceu', cost: '"build falhou, o que aconteceu? fap-backend"' },
        { label: 'Receber diagnóstico', cost: 'Stage + erro exato + testes falhos + recomendação' },
      ],
    },
  },
  {
    id: 'deploy',
    label: 'Publicar versão em HML',
    before: {
      title: 'Sem o FAP-AGENTE',
      steps: [
        { label: 'Verificar build no Jenkins', cost: 'Browser + login + navegar' },
        { label: 'Confirmar resultado dos testes', cost: 'Outra aba, relatório Surefire' },
        { label: 'Abrir UCD no browser', cost: 'Outra URL, outro login' },
        { label: 'Navegar até a aplicação', cost: 'Lista de apps, encontrar fap-backend' },
        { label: 'Verificar snapshots disponíveis', cost: 'Listar versões, identificar a certa' },
        { label: 'Selecionar ambiente HML', cost: 'Dropdown, confirmar' },
        { label: 'Disparar deploy', cost: 'Botão + confirmação' },
        { label: 'Monitorar execução', cost: 'Ficar atualizando a página até SUCCEEDED' },
      ],
    },
    after: {
      title: 'Com o FAP-AGENTE',
      steps: [
        { label: 'Verificar build', cost: '"status do build do fap-backend" → SUCCESS' },
        { label: 'Disparar deploy', cost: '"deployar fap-backend em HML" → confirmar com "ok"' },
        { label: 'Acompanhar', cost: 'Agente monitora e reporta quando conclui' },
      ],
    },
  },
  {
    id: 'onboard',
    label: 'Integrar novo membro',
    before: {
      title: 'Sem o FAP-AGENTE',
      steps: [
        { label: 'Ler documentação (se existir)', cost: 'Wiki desatualizada, README incompleto' },
        { label: 'Instalar Git, Java 21, Maven', cost: 'Procurar guias, versões corretas' },
        { label: 'Clonar repositórios', cost: 'Saber a URL, ter acesso ao SCM' },
        { label: 'Configurar banco Oracle', cost: 'SQL Developer, connection string, credenciais' },
        { label: 'Configurar ALM', cost: 'URL, usuário, senha, PA específica' },
        { label: 'Configurar SonarQube', cost: 'Token, URL, configuração IDE' },
        { label: 'Entender a arquitetura', cost: 'Perguntar para colega, ler código' },
        { label: 'Entender os módulos e padrões', cost: 'Semanas de exploração' },
      ],
    },
    after: {
      title: 'Com o FAP-AGENTE',
      steps: [
        { label: 'Digitar o comando', cost: '"olá fap-agente"' },
        { label: 'Responder 3 perguntas', cost: 'Nome, login e perfil' },
        { label: 'Seguir o wizard', cost: 'Pré-requisitos verificados, repos clonados, conexões configuradas' },
        { label: 'Ambiente pronto', cost: 'Comandos disponíveis para o perfil — no mesmo dia' },
      ],
    },
  },
]

export default function BeforeAfterSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)
  const [activeScenario, setActiveScenario] = useState('implement')

  const scenario = SCENARIOS.find(s => s.id === activeScenario)

  return (
    <section id="before-after" className="ba section-light" ref={sectionRef}>
      <div className="container">
        <div className={`ba__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Antes e depois
          </div>
          <h2 className="section-title section-title-dark">
            O que muda quando você tem<br />
            <span className="accent">contexto do produto no chat</span>
          </h2>
          <p className="section-subtitle section-subtitle-dark">
            Compare os fluxos reais — não em tempo abstrato, mas em etapas concretas que cada cenário elimina.
          </p>
        </div>

        {/* Scenario tabs */}
        <div className="ba__tabs">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              className={`ba__tab ${activeScenario === s.id ? 'ba__tab--active' : ''}`}
              onClick={() => setActiveScenario(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Comparison */}
        {scenario && (
          <div className="ba__comparison" key={scenario.id}>
            {/* Before */}
            <div className="ba__side ba__side--before">
              <div className="ba__side-header">
                <span className="ba__side-icon ba__side-icon--before">✗</span>
                <h3>{scenario.before.title}</h3>
                <span className="ba__side-count">{scenario.before.steps.length} etapas</span>
              </div>
              <ol className="ba__steps">
                {scenario.before.steps.map((step, i) => (
                  <li key={i} className="ba__step ba__step--before">
                    <div className="ba__step-num">{i + 1}</div>
                    <div>
                      <div className="ba__step-label">{step.label}</div>
                      <div className="ba__step-cost">{step.cost}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Arrow */}
            <div className="ba__arrow" aria-hidden="true">
              <div className="ba__arrow-icon">→</div>
              <div className="ba__arrow-label">com o<br />FAP-AGENTE</div>
            </div>

            {/* After */}
            <div className="ba__side ba__side--after">
              <div className="ba__side-header">
                <span className="ba__side-icon ba__side-icon--after">✓</span>
                <h3>{scenario.after.title}</h3>
                <span className="ba__side-count">{scenario.after.steps.length} etapas</span>
              </div>
              <ol className="ba__steps">
                {scenario.after.steps.map((step, i) => (
                  <li key={i} className="ba__step ba__step--after">
                    <div className="ba__step-num">{i + 1}</div>
                    <div>
                      <div className="ba__step-label">{step.label}</div>
                      <div className="ba__step-cost">{step.cost}</div>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Reduction indicator */}
              <div className="ba__reduction">
                <div className="ba__reduction-value">
                  −{scenario.before.steps.length - scenario.after.steps.length}
                </div>
                <div className="ba__reduction-label">
                  etapas eliminadas<br />
                  <span>{scenario.before.steps.length} → {scenario.after.steps.length}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
