import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import * as Accordion from '@radix-ui/react-accordion'
import { ArrowLeft, ArrowRight, ChevronDown, Lock, TriangleAlert } from 'lucide-react'
import { PERFIS, getPerfil } from '../../data/guia/perfis.js'
import { SKILLS, GRUPOS_SKILL } from '../../data/guia/skills.js'
import { FLUXOS, AGENTES, LOTE } from '../../data/guia/fluxos.js'
import { CONEXOES } from '../../data/guia/conexoes.js'
import { LIA } from '../../data/guia/paginas.js'
import { FAQ } from '../../data/guia/erros.js'
import { VERSOES } from '../../data/guia/novidades.js'
import { GLOSSARIO } from '../../data/guia/glossario.js'
import { useGuia } from '../GuiaContext.jsx'
import Rich from '../Rich.jsx'
import Diagnostico from '../Diagnostico.jsx'
import { Aviso, Barra, Cabecalho, FraseKiro, Icone } from '../ui.jsx'
import NaoEncontrada from './NaoEncontrada.jsx'

const conexaoNome = (id) => CONEXOES.find((c) => c.id === id)?.nome || id

// ---------------------------------------------------------------- Perfis
export function ListaPerfis() {
  return (
    <>
      <Cabecalho icone="Users" titulo="Funcionalidades por perfil" rotulo="Uso">
        <p>O que cada perfil faz no dia a dia, com os comandos, as skills e as conexões. O perfil é escolhido no wizard "olá fap-agente".</p>
      </Cabecalho>
      <div className="g-cards">
        {PERFIS.map((p) => (
          <Link key={p.id} to={`/guia/perfis/${p.id}`} className="g-card">
            <span className="g-card__icone"><Icone nome={p.icone} size={22} /></span>
            <h2 className="g-card__titulo">{p.nome}</h2>
            <p className="g-card__texto">{p.resumo}</p>
            <p className="g-muted">{p.conexoes.length} conexões · {p.skills.length} skills principais</p>
          </Link>
        ))}
      </div>
    </>
  )
}

export function DetalhePerfil() {
  const { id } = useParams()
  const { progresso } = useGuia()
  const p = getPerfil(id)
  if (!p) return <NaoEncontrada />
  return (
    <>
      <Link to="/guia/perfis" className="g-voltar"><ArrowLeft size={14} aria-hidden="true" /> Todos os perfis</Link>
      <Cabecalho icone={p.icone} titulo={p.nome} rotulo="Perfil">
        <p>{p.resumo}</p>
        <p><strong>O wizard configura:</strong> {p.configura}</p>
        <p><strong>O agente confere na sua máquina:</strong> <Rich>{p.prerequisitos.join(' · ')}</Rich></p>
      </Cabecalho>
      <h2 className="g-h2">No dia a dia</h2>
      <div className="g-grupos">
        {p.diaADia.map((g) => (
          <section key={g.titulo} className="g-grupo">
            <h3 className="g-h3">{g.titulo}</h3>
            <ul className="g-exemplos">{g.comandos.map((c) => <li key={c}><FraseKiro frase={c} rotulo="" /></li>)}</ul>
          </section>
        ))}
      </div>
      <h2 className="g-h2">Skills mais usadas</h2>
      <ul className="g-tags">
        {p.skills.map((s) => <li key={s}><Link to={`/guia/skills#${s}`} className="g-tag">{s}</Link></li>)}
      </ul>
      <h2 className="g-h2">Conexões deste perfil</h2>
      <div className="g-cards g-cards--compactos">
        {p.conexoes.map((cid) => {
          const c = CONEXOES.find((x) => x.id === cid)
          const feitos = (progresso[`conexao:${cid}`] || []).length
          return (
            <Link key={cid} to={`/guia/conexoes/${cid}`} className="g-card g-card--mini" style={{ '--cor': c.cor }}>
              <span className="g-card__icone"><Icone nome={c.icone} size={18} /></span>
              <span className="g-card__titulo">{c.nome}</span>
              <Barra valor={feitos} total={4} rotulo={`${c.nome}: ${feitos} de 4`} />
            </Link>
          )
        })}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- Skills
export function Skills() {
  const [grupo, setGrupo] = useState('')
  const [perfil, setPerfil] = useState('')
  const [texto, setTexto] = useState('')
  const filtradas = SKILLS.filter((s) => (!grupo || s.grupo === grupo) && (!perfil || s.perfis.includes(perfil)) && (!texto || (s.id + ' ' + s.oQueFaz + ' ' + s.gatilhos.join(' ')).toLowerCase().includes(texto.toLowerCase())))
  return (
    <>
      <Cabecalho icone="Sparkles" titulo="Skills" rotulo="Catálogo">
        <p><Rich>Uma [[skill|skill]] é uma receita que o agente segue. Você não precisa dizer o nome: peça com suas palavras e o agente escolhe. Os exemplos abaixo vêm da documentação do fap-agente; quando ela não traz uma frase, o exemplo é pedir pelo nome.</Rich></p>
      </Cabecalho>
      <div className="g-filtros">
        <label className="g-filtro"><span>Grupo</span>
          <select value={grupo} onChange={(e) => setGrupo(e.target.value)}>
            <option value="">Todos</option>
            {GRUPOS_SKILL.map((g) => <option key={g.id} value={g.id}>{g.rotulo}</option>)}
          </select>
        </label>
        <label className="g-filtro"><span>Perfil</span>
          <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
            <option value="">Todos</option>
            {PERFIS.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </label>
        <label className="g-filtro"><span>Procurar</span>
          <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="ex.: bug, HF, deploy" />
        </label>
        <span className="g-muted" aria-live="polite">{filtradas.length} de {SKILLS.length}</span>
      </div>
      {GRUPOS_SKILL.map((g) => {
        const lista = filtradas.filter((s) => s.grupo === g.id)
        if (!lista.length) return null
        return (
          <section key={g.id} aria-labelledby={`grupo-${g.id}`}>
            <h2 id={`grupo-${g.id}`} className="g-h2">{g.rotulo}</h2>
            <div className="g-skills">
              {lista.map((s) => (
                <article key={s.id} id={s.id} className="g-skill">
                  <h3 className="g-skill__nome"><code>{s.id}</code></h3>
                  <p><Rich>{s.oQueFaz}</Rich></p>
                  <ul className="g-exemplos">
                    {s.gatilhos.map((t) => (t.startsWith('Peça pelo nome') || t.startsWith('Usada') || t.startsWith('Automática') || t.includes('(o alm-ler-ib'))
                      ? <li key={t} className="g-muted"><Rich>{t}</Rich></li>
                      : <li key={t}><FraseKiro frase={t} rotulo="" /></li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

// ---------------------------------------------------------------- Agentes
export function Agentes() {
  return (
    <>
      <Cabecalho icone="Bot" titulo="Agentes e execução em lote" rotulo="Uso">
        <p><Rich>Os agentes ficam em `.kiro/agents/` (prompts em `agents/`). O `fap-orquestrador` coordena os outros quando você pede um lote de IBs.</Rich></p>
      </Cabecalho>
      <div className="g-cards">
        {AGENTES.map((a) => (
          <article key={a.id} className="g-card g-card--estatico">
            <div className="g-card__topo">
              <span className="g-card__icone"><Icone nome="Bot" size={20} /></span>
              {!a.escreve && <span className="g-selo g-selo--sem"><Lock size={12} aria-hidden="true" /> Sem escrita</span>}
            </div>
            <h2 className="g-card__titulo"><code>{a.nome}</code></h2>
            <p className="g-muted">{a.papel}</p>
            <p className="g-card__texto"><Rich>{a.desc}</Rich></p>
          </article>
        ))}
      </div>
      <section aria-labelledby="lote-titulo">
        <h2 id="lote-titulo" className="g-h2">O que é execução em lote</h2>
        <FraseKiro frase={LOTE.frase} />
        <ol className="g-grafo" aria-label="Ordem do lote">
          {LOTE.grafo.map((x, i) => (
            <li key={x} className="g-grafo__no">{x}{i < LOTE.grafo.length - 1 && <ArrowRight size={16} aria-hidden="true" className="g-grafo__seta" />}</li>
          ))}
        </ol>
        <ul className="g-lista">{LOTE.regras.map((r, i) => <li key={i}><Rich>{r}</Rich></li>)}</ul>
      </section>
    </>
  )
}

// ---------------------------------------------------------------- Fluxos
export function ListaFluxos() {
  return (
    <>
      <Cabecalho icone="Workflow" titulo="Fluxos completos" rotulo="Uso">
        <p>As tarefas mais comuns de ponta a ponta, com a frase de cada etapa.</p>
      </Cabecalho>
      <div className="g-cards">
        {FLUXOS.map((f) => (
          <Link key={f.id} to={`/guia/fluxos/${f.id}`} className="g-card">
            <span className="g-card__icone"><Icone nome={f.icone} size={22} /></span>
            <h2 className="g-card__titulo">{f.nome}</h2>
            <p className="g-card__texto">{f.resumo}</p>
            <p className="g-muted">{f.passos.length} etapas</p>
          </Link>
        ))}
      </div>
    </>
  )
}

export function DetalheFluxo() {
  const { id } = useParams()
  const f = FLUXOS.find((x) => x.id === id)
  if (!f) return <NaoEncontrada />
  return (
    <>
      <Link to="/guia/fluxos" className="g-voltar"><ArrowLeft size={14} aria-hidden="true" /> Todos os fluxos</Link>
      <Cabecalho icone={f.icone} titulo={f.nome} rotulo="Fluxo completo">
        <p>{f.resumo}</p>
      </Cabecalho>
      <Aviso tipo="info"><Rich>{f.regra}</Rich></Aviso>
      <ol className="g-timeline">
        {f.passos.map((p, i) => (
          <li key={i} className={`g-timeline__item ${p.cuidado ? 'g-timeline__item--cuidado' : ''}`}>
            <div className="g-timeline__n" aria-hidden="true">{i + 1}</div>
            <div className="g-timeline__corpo">
              <h2 className="g-h3">{p.titulo} {p.cuidado && <span className="g-selo g-selo--cuidado"><TriangleAlert size={12} aria-hidden="true" /> pede confirmação</span>}</h2>
              {p.frase && <FraseKiro frase={p.frase} />}
              <p><Rich>{p.desc}</Rich></p>
              <p className="g-timeline__links">
                {p.skill && <Link to={`/guia/skills#${p.skill}`} className="g-tag">skill {p.skill}</Link>}
                {p.conexao && <Link to={`/guia/conexoes/${p.conexao}`} className="g-tag">conexão {conexaoNome(p.conexao)}</Link>}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {f.extra && <Aviso tipo="info"><Rich>{f.extra}</Rich></Aviso>}
    </>
  )
}

// ---------------------------------------------------------------- LIA
export function Lia() {
  return (
    <>
      <Cabecalho icone="Terminal" titulo="Usar na LIA (OpenCode / Cline)" rotulo="Uso">
        <p><Rich>{LIA.intro}</Rich></p>
      </Cabecalho>
      <h2 className="g-h2">Antes de começar</h2>
      <div className="g-tabela-rolagem">
        <table className="g-tabela">
          <thead><tr><th scope="col">Item</th><th scope="col">O que fazer</th></tr></thead>
          <tbody>{LIA.prereq.map((x) => <tr key={x.item}><td>{x.item}</td><td><Rich>{x.acao}</Rich></td></tr>)}</tbody>
        </table>
      </div>
      <h2 className="g-h2">Abrir o fap-agente</h2>
      <div className="g-grupos">
        {LIA.abrir.map((x) => <section key={x.ferramenta} className="g-grupo"><h3 className="g-h3">{x.ferramenta}</h3><p><Rich>{x.passos}</Rich></p></section>)}
      </div>
      <h2 className="g-h2">O que funciona hoje</h2>
      <div className="g-tabela-rolagem">
        <table className="g-tabela">
          <thead><tr><th scope="col">Recurso</th><th scope="col">OpenCode</th><th scope="col">Cline</th></tr></thead>
          <tbody>{LIA.hoje.map((x) => <tr key={x.o}><td><Rich>{x.o}</Rich></td><td><Rich>{x.opencode}</Rich></td><td><Rich>{x.cline}</Rich></td></tr>)}</tbody>
        </table>
      </div>
      <p><Rich>{LIA.ponte}</Rich></p>
      <h2 className="g-h2">MCPs em cada ferramenta</h2>
      <div className="g-tabela-rolagem">
        <table className="g-tabela">
          <thead><tr><th scope="col">Ferramenta</th><th scope="col">Arquivo</th><th scope="col">Observação</th></tr></thead>
          <tbody>{LIA.mcps.map((x) => <tr key={x.ferramenta}><td>{x.ferramenta}</td><td><Rich>{x.arquivo}</Rich></td><td><Rich>{x.obs}</Rich></td></tr>)}</tbody>
        </table>
      </div>
      <Aviso tipo="info" titulo="Dicas"><ul className="g-lista">{LIA.dicas.map((d) => <li key={d}><Rich>{d}</Rich></li>)}</ul></Aviso>
      <Aviso tipo="seguranca" titulo="As mesmas regras valem na LIA"><Rich>Nunca cole senha, token ou URL de webhook no chat. Grave pelo `configurar-credenciais.ps1` no seu terminal.</Rich></Aviso>
    </>
  )
}

// ---------------------------------------------------------------- Problemas
export function Problemas() {
  return (
    <>
      <Cabecalho icone="Stethoscope" titulo="Problemas comuns" rotulo="Ajuda">
        <p>Escolha o sintoma e veja a solução. Para erros de uma conexão específica, abra o tutorial dela (seção "Se der erro").</p>
      </Cabecalho>
      <h2 className="g-h2">Diagnóstico de erros</h2>
      <Diagnostico />
      <h2 className="g-h2">Perguntas frequentes</h2>
      <Accordion.Root type="multiple" className="g-acc">
        {FAQ.map((f) => (
          <Accordion.Item key={f.p} value={f.p} className="g-acc__item">
            <Accordion.Header className="g-acc__h">
              <Accordion.Trigger className="g-acc__trigger"><Rich>{f.p}</Rich> <ChevronDown size={16} aria-hidden="true" /></Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="g-acc__conteudo"><p><Rich>{f.r}</Rich></p></Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  )
}

// ---------------------------------------------------------------- Novidades
export function Novidades() {
  return (
    <>
      <Cabecalho icone="Newspaper" titulo="Novidades" rotulo="Histórico">
        <p><Rich>Resumo do `CHANGELOG.json` do fap-agente.</Rich></p>
      </Cabecalho>
      <ol className="g-versoes">
        {VERSOES.map((v) => (
          <li key={v.versao} className="g-versao">
            <h2 className="g-h2">v{v.versao} <span className="g-muted g-versao__data">{v.data}</span></h2>
            <div className="g-cards g-cards--compactos">
              {v.itens.map((it) => (
                <article key={it.titulo} className="g-card g-card--estatico">
                  <h3 className="g-card__titulo">{it.titulo}</h3>
                  <p className="g-card__texto"><Rich>{it.desc}</Rich></p>
                  <ul className="g-exemplos">{it.comandos.map((c) => <li key={c}><FraseKiro frase={c} rotulo="" /></li>)}</ul>
                  {it.conexao && <Link to={`/guia/conexoes/${it.conexao}`} className="g-link">Tutorial da conexão →</Link>}
                  {it.pagina && <Link to={it.pagina} className="g-link">Ver no guia →</Link>}
                </article>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

// ---------------------------------------------------------------- Glossário
export function Glossario() {
  const itens = Object.entries(GLOSSARIO).sort((a, b) => a[1].termo.localeCompare(b[1].termo, 'pt-BR'))
  return (
    <>
      <Cabecalho icone="BookOpen" titulo="Glossário" rotulo="Ajuda">
        <p>No modo "Sou iniciante", estes termos aparecem sublinhados nos tutoriais: passe o mouse ou o foco do teclado para ver a explicação.</p>
      </Cabecalho>
      <dl className="g-glossario">
        {itens.map(([id, g]) => (
          <div key={id} id={id} className="g-glossario__item">
            <dt>{g.termo}</dt>
            <dd><Rich>{g.def}</Rich></dd>
          </div>
        ))}
      </dl>
    </>
  )
}
