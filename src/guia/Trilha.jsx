import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CircleCheck, RotateCcw } from 'lucide-react'
import { PERFIS, OBJETIVOS, TRILHAS } from '../data/guia/perfis.js'
import { CONEXOES } from '../data/guia/conexoes.js'
import { ler, gravar } from './storage.js'
import { useGuia } from './GuiaContext.jsx'
import { tituloDe } from './rotas.js'
import { Icone } from './ui.jsx'

function montar(perfilId, objetivoId) {
  const perfil = PERFIS.find((p) => p.id === perfilId)
  const t = TRILHAS[objetivoId]
  if (!perfil || !t) return []
  const troca = (p) => p.replace(':perfil', perfilId)
  let conexoes = t.conexoes === 'perfil' ? perfil.conexoes : t.conexoes
  if (t.conexoes !== 'perfil') {
    const doPerfil = conexoes.filter((c) => perfil.conexoes.includes(c))
    if (doPerfil.length) conexoes = doPerfil
  }
  return [
    ...t.antes.map(troca),
    ...conexoes.map((id) => `/guia/conexoes/${id}`),
    ...t.depois.map(troca),
  ]
}

// Assistente "O que você quer fazer?": perfil + objetivo → trilha de tutoriais na ordem.
export default function Trilha() {
  const { progresso } = useGuia()
  const [escolha, setEscolha] = useState(() => ler('trilha', { perfil: '', objetivo: '' }))
  const salvar = (nova) => { setEscolha(nova); gravar('trilha', nova) }
  const passos = montar(escolha.perfil, escolha.objetivo)

  const conexaoCompleta = (path) => {
    const id = path.split('/')[3]
    if (!path.startsWith('/guia/conexoes/') || !CONEXOES.find((c) => c.id === id)) return false
    return (progresso[`conexao:${id}`] || []).length >= 4
  }

  return (
    <section className="g-trilha" aria-labelledby="trilha-titulo">
      <h2 id="trilha-titulo" className="g-h2">O que você quer fazer?</h2>
      <div className="g-trilha__passo">
        <h3>1. Seu perfil</h3>
        <div className="g-chips" role="group" aria-label="Perfil">
          {PERFIS.map((p) => (
            <button key={p.id} type="button" className={`g-chip ${escolha.perfil === p.id ? 'g-chip--on' : ''}`} aria-pressed={escolha.perfil === p.id} onClick={() => salvar({ ...escolha, perfil: p.id })}>
              <Icone nome={p.icone} size={14} /> {p.nome}
            </button>
          ))}
        </div>
      </div>
      <div className="g-trilha__passo">
        <h3>2. Seu objetivo</h3>
        <div className="g-objetivos" role="group" aria-label="Objetivo">
          {OBJETIVOS.map((o) => (
            <button key={o.id} type="button" className={`g-objetivo ${escolha.objetivo === o.id ? 'g-objetivo--on' : ''}`} aria-pressed={escolha.objetivo === o.id} onClick={() => salvar({ ...escolha, objetivo: o.id })}>
              <strong>{o.rotulo}</strong>
              <span>{o.desc}</span>
            </button>
          ))}
        </div>
      </div>
      {passos.length > 0 ? (
        <div className="g-trilha__resultado" aria-live="polite">
          <div className="g-trilha__resultado-topo">
            <h3>Sua trilha ({passos.length} etapas)</h3>
            <button type="button" className="g-btn-link" onClick={() => salvar({ perfil: '', objetivo: '' })}>
              <RotateCcw size={14} aria-hidden="true" /> Escolher de novo
            </button>
          </div>
          <ol className="g-trilha__lista">
            {passos.map((p, i) => (
              <li key={p}>
                <Link to={p} className="g-trilha__item">
                  <span className="g-trilha__n">{conexaoCompleta(p) ? <CircleCheck size={16} aria-label="concluído" /> : i + 1}</span>
                  <span>{tituloDe(p)}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="g-muted">Escolha o perfil e o objetivo para montar a trilha.</p>
      )}
    </section>
  )
}
