import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import * as Tabs from '@radix-ui/react-tabs'
import { CONEXOES, AUTH_TIPOS } from '../data/guia/conexoes.js'
import { PERFIS } from '../data/guia/perfis.js'
import { Icone } from './ui.jsx'

// Mapa visual: por tipo de acesso (token × login da rede × navegador…) e matriz conexão × perfil.
export default function Mapa() {
  const [perfil, setPerfil] = useState('')
  const usa = (c) => !perfil || PERFIS.find((p) => p.id === perfil)?.conexoes.includes(c.id)

  return (
    <div className="g-mapa">
      <div className="g-chips" role="group" aria-label="Destacar conexões de um perfil">
        <button type="button" className={`g-chip ${!perfil ? 'g-chip--on' : ''}`} aria-pressed={!perfil} onClick={() => setPerfil('')}>Todos</button>
        {PERFIS.map((p) => (
          <button key={p.id} type="button" className={`g-chip ${perfil === p.id ? 'g-chip--on' : ''}`} aria-pressed={perfil === p.id} onClick={() => setPerfil(p.id)}>{p.nome}</button>
        ))}
      </div>
      <Tabs.Root defaultValue="acesso">
        <Tabs.List className="g-tabs" aria-label="Visão do mapa">
          <Tabs.Trigger value="acesso" className="g-tab">Por tipo de acesso</Tabs.Trigger>
          <Tabs.Trigger value="perfil" className="g-tab">Conexão × perfil</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="acesso" className="g-mapa__colunas">
          {Object.entries(AUTH_TIPOS).map(([tipo, info]) => {
            const lista = CONEXOES.filter((c) => c.auth === tipo)
            return (
              <section key={tipo} className={`g-mapa__col g-mapa__col--${tipo}`}>
                <h3>{info.rotulo}</h3>
                <p>{info.desc}</p>
                <ul>
                  {lista.map((c) => (
                    <li key={c.id} className={usa(c) ? '' : 'g-mapa__apagado'}>
                      <Link to={`/guia/conexoes/${c.id}`} className="g-mapa__no" style={{ '--cor': c.cor }}>
                        <Icone nome={c.icone} size={16} /> {c.nome}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </Tabs.Content>
        <Tabs.Content value="perfil">
          <div className="g-tabela-rolagem">
            <table className="g-tabela g-mapa__matriz">
              <caption className="sr-only">Quais perfis usam cada conexão</caption>
              <thead>
                <tr>
                  <th scope="col">Conexão</th>
                  <th scope="col">Acesso</th>
                  {PERFIS.map((p) => <th key={p.id} scope="col" className={perfil === p.id ? 'g-col-on' : ''}>{p.nome.split(' ')[0]}</th>)}
                </tr>
              </thead>
              <tbody>
                {CONEXOES.map((c) => (
                  <tr key={c.id}>
                    <th scope="row"><Link to={`/guia/conexoes/${c.id}`} className="g-link">{c.nome}</Link></th>
                    <td>{AUTH_TIPOS[c.auth].rotulo}</td>
                    {PERFIS.map((p) => {
                      const sim = p.conexoes.includes(c.id)
                      return <td key={p.id} className={perfil === p.id ? 'g-col-on' : ''}>{sim ? <span aria-label="usa">●</span> : <span aria-label="não usa" className="g-muted">·</span>}</td>
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="g-fonte">Perfis × conexões a partir do wizard de onboarding (etapas por perfil e tabela de conexões Dataprev). SIBE e Clarity não têm perfil definido na documentação.</p>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  )
}
