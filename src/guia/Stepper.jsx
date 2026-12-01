import React from 'react'
import { CircleCheck, RotateCcw } from 'lucide-react'
import { useGuia } from './GuiaContext.jsx'
import { Barra } from './ui.jsx'

// Tutorial em passos com checkbox "feito" e progresso salvo no navegador.
// passos: [{ id, titulo, conteudo }]
export default function Stepper({ grupo, passos, rotulo }) {
  const { progresso, marcarPasso, zerarGrupo } = useGuia()
  const feitos = new Set(progresso[grupo] || [])
  const total = passos.length
  const qtd = passos.filter((p) => feitos.has(p.id)).length
  const proximo = passos.find((p) => !feitos.has(p.id))

  return (
    <section className="g-stepper" aria-label={rotulo || 'Passo a passo'}>
      <div className="g-stepper__topo">
        <div className="g-stepper__status">
          {qtd === total ? (
            <span className="g-stepper__ok"><CircleCheck size={18} aria-hidden="true" /> Tudo feito</span>
          ) : (
            <span>Próximo: <strong>{proximo?.titulo}</strong></span>
          )}
        </div>
        <Barra valor={qtd} total={total} rotulo={`Progresso: ${qtd} de ${total} passos`} />
        {qtd > 0 && (
          <button type="button" className="g-btn-link" onClick={() => zerarGrupo(grupo)}>
            <RotateCcw size={14} aria-hidden="true" /> Recomeçar
          </button>
        )}
      </div>
      <ol className="g-stepper__lista">
        {passos.map((p, i) => {
          const feito = feitos.has(p.id)
          const idCheck = `${grupo}-${p.id}`
          return (
            <li key={p.id} className={`g-passo ${feito ? 'g-passo--feito' : ''} ${proximo?.id === p.id ? 'g-passo--atual' : ''}`}>
              <div className="g-passo__num" aria-hidden="true">{feito ? '✓' : i + 1}</div>
              <div className="g-passo__corpo">
                <h3 className="g-passo__titulo">{p.titulo}</h3>
                <div className="g-passo__conteudo">{p.conteudo}</div>
                <label className="g-passo__check" htmlFor={idCheck}>
                  <input id={idCheck} type="checkbox" checked={feito} onChange={(e) => marcarPasso(grupo, p.id, e.target.checked)} />
                  Feito
                </label>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
