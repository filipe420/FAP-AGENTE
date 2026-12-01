import React, { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import * as Tooltip from '@radix-ui/react-tooltip'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { GuiaProvider, useGuia } from './GuiaContext.jsx'
import { PAGINAS } from './rotas.js'
import { Icone } from './ui.jsx'
import Busca from './Busca.jsx'
import { Inicio, Comecar, Credenciais, MinhasConexoes, PaginaMapa } from './paginas/Basicas.jsx'
import { ListaConexoes, DetalheConexao } from './paginas/Conexoes.jsx'
import { ListaPerfis, DetalhePerfil, Skills, Agentes, ListaFluxos, DetalheFluxo, Lia, Problemas, Novidades, Glossario } from './paginas/Uso.jsx'
import NaoEncontrada from './paginas/NaoEncontrada.jsx'
import { VERSAO } from '../data/guia/novidades.js'
import './guia.css'

const GRUPOS = [...new Set(PAGINAS.map((p) => p.grupo))]

function ChaveModo() {
  const { modo, setModo } = useGuia()
  return (
    <div className="g-modo" role="radiogroup" aria-label="Nível de detalhe">
      <button type="button" role="radio" aria-checked={modo === 'iniciante'} className={`g-modo__op ${modo === 'iniciante' ? 'g-modo__op--on' : ''}`} onClick={() => setModo('iniciante')}>Sou iniciante</button>
      <button type="button" role="radio" aria-checked={modo === 'avancado'} className={`g-modo__op ${modo === 'avancado' ? 'g-modo__op--on' : ''}`} onClick={() => setModo('avancado')}>Já sei o que estou fazendo</button>
    </div>
  )
}

function Layout() {
  const { tema, setTema, modo } = useGuia()
  const [busca, setBusca] = useState(false)
  const [menu, setMenu] = useState(false)
  const local = useLocation()

  useEffect(() => {
    setMenu(false)
    if (!local.hash) { window.scrollTo(0, 0); return undefined }
    const t = setTimeout(() => document.getElementById(decodeURIComponent(local.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    return () => clearTimeout(t)
  }, [local.pathname, local.hash])

  return (
    <div className="guia" data-modo={modo}>
      <a href="#guia-conteudo" className="g-pular" onClick={(e) => { e.preventDefault(); document.getElementById('guia-conteudo')?.focus() }}>Pular para o conteúdo</a>
      <div className="g-topo">
        <div className="g-topo__inner">
          <button type="button" className="g-btn-icone g-topo__menu" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="g-lateral" aria-label="Menu do guia">
            {menu ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
          <span className="g-topo__marca">Guia <span className="g-muted">v{VERSAO}</span></span>
          <ChaveModo />
          <div className="g-topo__acoes">
            <button type="button" className="g-busca-btn" onClick={() => setBusca(true)} aria-label="Buscar no guia (Ctrl+K)">
              <Search size={16} aria-hidden="true" /> <span>Buscar</span> <kbd>Ctrl K</kbd>
            </button>
            <button type="button" className="g-btn-icone" onClick={() => setTema(tema === 'escuro' ? 'claro' : 'escuro')} aria-label={tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro'}>
              {tema === 'escuro' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
      <div className="g-corpo">
        <nav id="g-lateral" className={`g-lateral ${menu ? 'g-lateral--aberta' : ''}`} aria-label="Seções do guia">
          {GRUPOS.map((g) => (
            <div key={g} className="g-lateral__grupo">
              <div className="g-lateral__titulo">{g}</div>
              <ul>
                {PAGINAS.filter((p) => p.grupo === g).map((p) => (
                  <li key={p.path}>
                    <NavLink to={p.path} end={p.path === '/guia'} className={({ isActive }) => `g-lateral__link ${isActive ? 'g-lateral__link--on' : ''}`}>
                      <Icone nome={p.icone} size={16} /> {p.titulo}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <main id="guia-conteudo" className="g-conteudo" tabIndex={-1}>
          <Routes>
            <Route index element={<Inicio />} />
            <Route path="comecar" element={<Comecar />} />
            <Route path="conexoes" element={<ListaConexoes />} />
            <Route path="conexoes/:id" element={<DetalheConexao />} />
            <Route path="mapa" element={<PaginaMapa />} />
            <Route path="credenciais" element={<Credenciais />} />
            <Route path="minhas-conexoes" element={<MinhasConexoes />} />
            <Route path="perfis" element={<ListaPerfis />} />
            <Route path="perfis/:id" element={<DetalhePerfil />} />
            <Route path="skills" element={<Skills />} />
            <Route path="agentes" element={<Agentes />} />
            <Route path="fluxos" element={<ListaFluxos />} />
            <Route path="fluxos/:id" element={<DetalheFluxo />} />
            <Route path="lia" element={<Lia />} />
            <Route path="problemas" element={<Problemas />} />
            <Route path="glossario" element={<Glossario />} />
            <Route path="novidades" element={<Novidades />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Routes>
        </main>
      </div>
      <Busca aberto={busca} setAberto={setBusca} />
    </div>
  )
}

export default function GuiaApp() {
  return (
    <GuiaProvider>
      <Tooltip.Provider delayDuration={150}>
        <Layout />
      </Tooltip.Provider>
    </GuiaProvider>
  )
}
