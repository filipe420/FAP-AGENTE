import React, { useRef, useState, useEffect } from 'react'
import './OnboardingSection.css'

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

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Abra o Kiro',
    desc: 'Com o workspace FAP aberto (fap-backend, fap-frontend, fap-agente)',
    code: null,
  },
  {
    step: '02',
    title: 'Conecte na VPN',
    desc: 'Prevnet obrigatória — Oracle, ALM, Jenkins, UCD, SIBE só na rede interna',
    code: null,
  },
  {
    step: '03',
    title: 'Digite o comando',
    desc: 'Uma única mensagem inicia o wizard completo',
    code: 'olá fap-agente',
  },
  {
    step: '04',
    title: 'Responda 3 perguntas',
    desc: 'Nome, login da rede e perfil (1-6). Uma pergunta por vez, sem pressa.',
    code: null,
  },
  {
    step: '05',
    title: 'Aguarde a configuração',
    desc: 'O agente instala pré-requisitos, clona repos, instala pacotes e gera o mcp.json',
    code: null,
  },
  {
    step: '06',
    title: 'Ambiente pronto',
    desc: 'Oracle, ALM, SonarQube e mais — testados e funcionando. Comandos do perfil apresentados.',
    code: null,
  },
]

const QUICK_COMMANDS = [
  { cmd: 'implementar protótipo fap-certifica-prototipo', desc: 'Código de produção completo', icon: '⭐' },
  { cmd: 'triagem sonar', desc: 'Plano de ataque do débito técnico', icon: '🔍' },
  { cmd: 'deployar fap-backend em HML', desc: 'Deploy completo com confirmação', icon: '🚀' },
  { cmd: 'build falhou, o que aconteceu?', desc: 'Diagnóstico imediato do build', icon: '🏗️' },
  { cmd: 'ler IB 636391', desc: 'Work item estruturado do ALM', icon: '📋' },
  { cmd: 'buscar bugs no módulo de contestação', desc: 'Relatório de bugs com severidade', icon: '🐛' },
  { cmd: 'como funciona o cálculo do FAP?', desc: 'Busca semântica na documentação', icon: '📚' },
  { cmd: 'especificar IB 636391', desc: 'HF + EL + REG + tarefas gerados', icon: '✍️' },
]

export default function OnboardingSection() {
  const sectionRef = useRef(null)
  const visible = useScrollReveal(sectionRef)
  const [copied, setCopied] = useState(null)

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text).catch(() => { })
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="onboarding" className="ob section-dark" ref={sectionRef}>
      <div className="container">
        <div className={`ob__header ${visible ? 'visible' : ''}`}>
          <div className="section-label">
            <span className="section-label-dot" />
            Início rápido
          </div>
          <h2 className="section-title">
            De zero ao ambiente completo<br />
            <span className="accent">em um único comando</span>
          </h2>
          <p className="section-subtitle">
            Não existe uma longa documentação de instalação. O wizard cuida de tudo —
            desde verificar se o Java está instalado até testar a conexão com o banco.
          </p>
        </div>

        {/* Steps */}
        <div className="ob__steps-grid">
          {ONBOARDING_STEPS.map((step, i) => (
            <div
              key={step.step}
              className={`ob__step ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="ob__step-number">{step.step}</div>
              <h3 className="ob__step-title">{step.title}</h3>
              <p className="ob__step-desc">{step.desc}</p>
              {step.code && (
                <div className="ob__step-code">
                  <code>{step.code}</code>
                  <button
                    className="ob__step-copy"
                    onClick={() => copyToClipboard(step.code, step.step)}
                    aria-label={`Copiar comando: ${step.code}`}
                  >
                    {copied === step.step ? '✓' : '⧉'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick commands */}
        <div className={`ob__commands ${visible ? 'visible' : ''}`}>
          <h3 className="ob__commands-title">Comandos mais usados</h3>
          <p className="ob__commands-subtitle">
            Após a configuração inicial, esses são os comandos que o time usa diariamente.
          </p>
          <div className="ob__commands-grid">
            {QUICK_COMMANDS.map((item) => (
              <button
                key={item.cmd}
                className="ob__command-item"
                onClick={() => copyToClipboard(item.cmd, item.cmd)}
                title="Clique para copiar"
              >
                <span className="ob__command-icon">{item.icon}</span>
                <div className="ob__command-body">
                  <code className="ob__command-cmd">{item.cmd}</code>
                  <span className="ob__command-desc">{item.desc}</span>
                </div>
                <span className="ob__command-copy" aria-hidden="true">
                  {copied === item.cmd ? '✓' : '⧉'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`ob__cta ${visible ? 'visible' : ''}`}>
          <div className="ob__cta-content">
            <h3 className="ob__cta-title">Pronto para começar?</h3>
            <p className="ob__cta-desc">
              Você precisa do Kiro instalado, VPN conectada e acesso ao SCM Prevnet.
              O wizard cuida do resto.
            </p>
          </div>
          <div className="ob__cta-cmd-wrapper">
            <div className="ob__cta-cmd">
              <span className="ob__cta-prompt">❯</span>
              <span className="ob__cta-text">olá fap-agente</span>
            </div>
            <p className="ob__cta-note">
              Um único comando · Wizard guiado · Ambiente completo em minutos
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
