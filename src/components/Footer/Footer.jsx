import React from 'react'
import './Footer.css'

const NAV_LINKS = [
  { id: 'home', label: 'Início' },
  { id: 'how-it-works', label: 'Como funciona' },
  { id: 'capabilities', label: 'Capacidades' },
  { id: 'architecture', label: 'Arquitetura' },
  { id: 'integrations', label: 'Integrações' },
  { id: 'profiles', label: 'Perfis' },
  { id: 'before-after', label: 'Antes e depois' },
  { id: 'onboarding', label: 'Início rápido' },
]

const INTEGRATIONS_LIST = [
  'Oracle DB', 'ALM ELM', 'ALM CCM', 'SonarQube', 'Jenkins CI/CD', 'UrbanCode Deploy', 'SharePoint', 'SIBE',
]

const SKILLS_LIST = [
  'Implementar Protótipo', 'Criar Protótipo', 'Buscar Bugs', 'Corrigir Bugs',
  'Revisar Implementação', 'Executar em Lote', 'Triagem Sonar', 'Corrigir Sonar',
  'Diagnóstico Jenkins', 'Gerenciar Deploy', 'Consultar Oracle', 'Ler IB ALM',
  'Requisitos ELM', 'Buscar SharePoint', 'Consultar SIBE', 'Setup de Projeto',
  'Análise Cálculo FAP', 'Especificar IB',
]

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#1351B4" />
              <path d="M7 14C7 10.134 10.134 7 14 7V7C17.866 7 21 10.134 21 14V14C21 17.866 17.866 21 14 21V21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="14" cy="14" r="3" fill="white" />
              <path d="M14 17V21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="10" cy="20" r="1.5" fill="#50FA7B" />
            </svg>
            <span className="footer__logo-text">
              FAP<span>-AGENTE</span>
            </span>
          </div>
          <p className="footer__brand-desc">
            Assistente de desenvolvimento com IA para o sistema FAP da Dataprev.
            Contexto real, ferramentas reais, resultados reais.
          </p>
          <div className="footer__meta">
            <span className="footer__meta-item">v1.4.0</span>
            <span className="footer__meta-sep">·</span>
            <span className="footer__meta-item">Runtime: Kiro</span>
            <span className="footer__meta-sep">·</span>
            <span className="footer__meta-item">Dataprev</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="footer__col">
          <h3 className="footer__col-title">Navegação</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  className="footer__link"
                  onClick={() => scrollTo(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Integrations */}
        <div className="footer__col">
          <h3 className="footer__col-title">Integrações</h3>
          <ul className="footer__links">
            {INTEGRATIONS_LIST.map((item) => (
              <li key={item}>
                <span className="footer__text">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills */}
        <div className="footer__col footer__col--skills">
          <h3 className="footer__col-title">Capacidades ({SKILLS_LIST.length})</h3>
          <div className="footer__skills">
            {SKILLS_LIST.map((skill) => (
              <span key={skill} className="footer__skill">{skill}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__bottom-text">
            FAP-AGENTE — Sistema FAP · Dataprev — Empresa de Tecnologia e Informações da Previdência Social
          </p>
          <p className="footer__bottom-text footer__bottom-text--right">
            Produção da página ≠ dados reais do sistema · Uso interno
          </p>
        </div>
      </div>
    </footer>
  )
}
