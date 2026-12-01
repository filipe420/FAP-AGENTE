import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { SINTOMAS } from '../data/guia/erros.js'
import { CONEXOES } from '../data/guia/conexoes.js'
import Rich from './Rich.jsx'

// A pessoa escolhe o sintoma (e, se quiser, a conexão) e recebe a solução.
export default function Diagnostico({ conexaoInicial = '' }) {
  const [sintoma, setSintoma] = useState('')
  const [conexao, setConexao] = useState(conexaoInicial)
  const s = SINTOMAS.find((x) => x.id === sintoma)
  const c = CONEXOES.find((x) => x.id === conexao)

  return (
    <div className="g-diag">
      <fieldset className="g-diag__sintomas">
        <legend>1. O que aconteceu?</legend>
        <div className="g-chips">
          {SINTOMAS.map((x) => (
            <button key={x.id} id={x.id} type="button" className={`g-chip ${sintoma === x.id ? 'g-chip--on' : ''}`} aria-pressed={sintoma === x.id} onClick={() => setSintoma(x.id)}>
              <Rich>{x.rotulo}</Rich>
            </button>
          ))}
        </div>
      </fieldset>
      <label className="g-diag__conexao">
        <span>2. Em qual conexão? (opcional)</span>
        <select value={conexao} onChange={(e) => setConexao(e.target.value)}>
          <option value="">Qualquer uma</option>
          {CONEXOES.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
        </select>
      </label>
      {s ? (
        <div className="g-diag__resposta" aria-live="polite">
          <h3><Rich>{s.rotulo}</Rich></h3>
          <p><strong>Causa provável:</strong> <Rich>{s.causa}</Rich></p>
          <ol>{s.passos.map((p, i) => <li key={i}><Rich>{p}</Rich></li>)}</ol>
          {s.obs && <p className="g-diag__obs"><Rich>{s.obs}</Rich></p>}
          {c && (
            <div className="g-diag__especifico">
              <h4>Erros conhecidos de {c.nome}</h4>
              <ul>{c.erros.map((e, i) => <li key={i}><Rich>{`**${e.sintoma}**: ${e.solucao}`}</Rich></li>)}</ul>
              <Link to={`/guia/conexoes/${c.id}`} className="g-link">Abrir o tutorial de {c.nome}</Link>
            </div>
          )}
        </div>
      ) : (
        <p className="g-diag__dica">Escolha um sintoma para ver a solução.</p>
      )}
    </div>
  )
}
