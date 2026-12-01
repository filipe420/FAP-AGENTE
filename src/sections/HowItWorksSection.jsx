import React, { useRef, useEffect, useState } from 'react'
import { VERSAO } from '../data/guia/novidades.js'
import './HowItWorksSection.css'

const FLOW_STEPS = [
  {
    number: '01',
    icon: '💬',
    title: 'Solicitação',
    description: 'Você descreve o que precisa em linguagem natural — implementar uma feature, diagnosticar um bug, disparar um deploy, consultar um IB.',
    example: '"implementar protótipo fap-certifica-prototipo"',
    color: '#1351B4',
  },
  {
    number: '02',
    icon: '🧠',
    title: 'Interpretação',
    description: 'O agente interpreta a intenção, identifica a skill adequada e determina quais contextos precisam ser consultados para executar a tarefa.',
    example: 'Identifica: skill implementar-prototipo + contexto BE + FE + banco',
    color: '#2670E8',
  },
  {
    number: '03',
    icon: '📚',
    title: 'Construção do contexto',
    description: 'Lê o código existente nos repositórios, consulta o banco Oracle, acessa o ALM, o SonarQube — tudo o que precisa para entender o estado atual do sistema.',
    example: 'Lê fap-backend, fap-frontend, consulta schema FAP, lê spec do IB',
    color: '#168821',
  },
  {
    number: '04',
    icon: '⚙️',
    title: 'Execução',
    description: 'Usa as ferramentas corretas na ordem certa — cria arquivos, executa análises, faz consultas, dispara builds — tudo com confirmações antes de ações críticas.',
    example: 'Cria Controller, Service, Repository, DTO, componente React, testes',
    color: '#856404',
  },
  {
    number: '05',
    icon: '✅',
    title: 'Resultado',
    description: 'Entrega o resultado com rastreabilidade — código de produção pronto, diagnóstico formatado, relatório de deploy, ou análise de dados — direto no chat.',
    example: 'Código implementado + testes 84% cobertura + Sonar limpo',
    color: '#1351B4',
  },
]

const CONTEXT_ITEMS = [
  { label: 'fap-backend', sublabel: 'Java 21 + Spring Boot', icon: '☕' },
  { label: 'fap-frontend', sublabel: 'React 17 + MUI 4', icon: '⚛️' },
  { label: 'Oracle FAP', sublabel: '11 packages PKG_FAP_*', icon: '🗄️' },
  { label: 'ALM CCM/ELM', sublabel: 'IBs, requisitos, specs', icon: '📋' },
  { label: 'SonarQube', sublabel: 'qa.prevnet', icon: '🔍' },
  { label: 'Jenkins', sublabel: '15 tools · MPS/FAP', icon: '🏗️' },
  { label: 'UCD', sublabel: '12 tools · 4 aplicações', icon: '🚀' },
  { label: 'SharePoint', sublabel: 'Docs equipe FAP', icon: '📚' },
  { label: 'SIBE', sublabel: '13 tools · benefícios', icon: '🏥' },
]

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

export default function HowItWorksSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)

  return (
    <section id="how-it-works" className="how section-dark-2" ref={sectionRef}>
      <div className="container">
        <div className={`how__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Como funciona
          </div>
          <h2 className="section-title">
            Contexto + ferramentas +<br />
            <span className="accent">execução inteligente</span>
          </h2>
          <p className="section-subtitle">
            O FAP-AGENTE não apenas responde perguntas. Ele executa tarefas completas,
            usando o conhecimento profundo do produto para tomar decisões corretas em cada etapa.
          </p>
        </div>

        {/* Flow steps */}
        <div className="how__flow">
          {FLOW_STEPS.map((step, i) => (
            <div
              key={step.number}
              className={`how__step ${visible ? 'visible' : ''}`}
              style={{ animationDelay: `${i * 0.1}s`, transitionDelay: `${i * 0.1}s` }}
            >
              <div className="how__step-number" style={{ color: step.color }}>
                {step.number}
              </div>
              <div className="how__step-icon">{step.icon}</div>
              <h3 className="how__step-title">{step.title}</h3>
              <p className="how__step-desc">{step.description}</p>
              <div className="how__step-example">
                <code>{step.example}</code>
              </div>
              {i < FLOW_STEPS.length - 1 && (
                <div className="how__step-arrow" aria-hidden="true">→</div>
              )}
            </div>
          ))}
        </div>

        {/* Context diagram */}
        <div className={`how__context ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
          <div className="how__context-label">
            Contexto que o agente conhece
          </div>
          <div className="how__context-center">
            <div className="how__context-agent">
              <div className="how__context-agent-icon">🤖</div>
              <div className="how__context-agent-name">FAP-AGENTE</div>
              <div className="how__context-agent-version">v{VERSAO}</div>
            </div>
          </div>
          <div className="how__context-items">
            {CONTEXT_ITEMS.map((item, i) => (
              <div
                key={item.label}
                className="how__context-item"
                style={{ animationDelay: `${0.5 + i * 0.06}s` }}
              >
                <span className="how__context-item-icon">{item.icon}</span>
                <div>
                  <div className="how__context-item-label">{item.label}</div>
                  <div className="how__context-item-sub">{item.sublabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key point */}
        <div className={`how__key-point ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
          <div className="how__key-point-icon">💡</div>
          <div className="how__key-point-text">
            <strong>A diferença fundamental:</strong> uma IA genérica não sabe como seu projeto funciona.
            O FAP-AGENTE conhece a estrutura, os padrões, as entidades, as rotas, os componentes e as
            regras de negócio do FAP — e usa esse conhecimento em cada resposta e em cada ação.
          </div>
        </div>
      </div>
    </section>
  )
}
