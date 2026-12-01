import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react'
import { CONEXOES, AUTH_TIPOS, ERROS_COMUNS, cmdCredencial, telaCredencial, getConexao } from '../../data/guia/conexoes.js'
import { PERFIS } from '../../data/guia/perfis.js'
import { useGuia } from '../GuiaContext.jsx'
import Rich from '../Rich.jsx'
import Stepper from '../Stepper.jsx'
import { Aviso, AvisoToken, Barra, BlocoComando, Cabecalho, Captura, Fonte, FraseKiro, Icone } from '../ui.jsx'
import NaoEncontrada from './NaoEncontrada.jsx'

const PASSOS_TOTAL = 4
const nomePerfil = (id) => PERFIS.find((p) => p.id === id)?.nome

function SeloAuth({ auth }) {
  return <span className={`g-selo g-selo--${auth}`}>{AUTH_TIPOS[auth].rotulo}</span>
}

// ---------------------------------------------------------------- Lista
export function ListaConexoes() {
  const { progresso } = useGuia()
  const [perfil, setPerfil] = useState('')
  const [texto, setTexto] = useState('')
  const filtradas = CONEXOES.filter((c) => {
    if (perfil && !PERFIS.find((p) => p.id === perfil)?.conexoes.includes(c.id)) return false
    if (texto && !(c.nome + ' ' + c.oQueE + ' ' + c.mcps.map((m) => m.id).join(' ')).toLowerCase().includes(texto.toLowerCase())) return false
    return true
  })

  return (
    <>
      <Cabecalho icone="Plug" titulo="Conexões" rotulo="Tutoriais">
        <p>Cada card abre um tutorial passo a passo: para que serve, o que precisa, como gerar a credencial, como configurar, como testar e o que fazer quando der erro. O progresso fica salvo neste navegador.</p>
        <p><Link to="/guia/mapa" className="g-link">Ver o mapa visual das conexões</Link> · <Link to="/guia/minhas-conexoes" className="g-link">Checklist "Minhas conexões"</Link></p>
      </Cabecalho>
      <div className="g-filtros">
        <label className="g-filtro">
          <span>Filtrar por perfil</span>
          <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
            <option value="">Todos os perfis</option>
            {PERFIS.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
        </label>
        <label className="g-filtro">
          <span>Procurar</span>
          <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="ex.: logs, token, deploy" />
        </label>
        <span className="g-muted" aria-live="polite">{filtradas.length} de {CONEXOES.length}</span>
      </div>
      <div className="g-cards">
        {filtradas.map((c) => {
          const feitos = (progresso[`conexao:${c.id}`] || []).length
          return (
            <Link key={c.id} to={`/guia/conexoes/${c.id}`} className="g-card g-card--conexao" style={{ '--cor': c.cor }}>
              <div className="g-card__topo">
                <span className="g-card__icone"><Icone nome={c.icone} size={22} /></span>
                <SeloAuth auth={c.auth} />
              </div>
              <h2 className="g-card__titulo">{c.nome}</h2>
              <p className="g-card__texto"><Rich>{c.oQueE}</Rich></p>
              <div className="g-card__rodape">
                {feitos >= PASSOS_TOTAL ? <span className="g-ok"><CircleCheck size={14} aria-hidden="true" /> Configurado</span> : <Barra valor={feitos} total={PASSOS_TOTAL} rotulo={`${c.nome}: ${feitos} de ${PASSOS_TOTAL} passos`} />}
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- Partes do tutorial
function Terminal({ c }) {
  const t = c.terminal
  if (t.semCredencial) return <p><Rich>Esta conexão não pede credencial no terminal.</Rich></p>
  if (t.aConfirmar) return <Aviso tipo="confirmar" titulo="Sem script de terminal para esta credencial"><Rich>{t.aConfirmar}</Rich></Aviso>
  if (t.custom) return (<><p><Rich>{t.custom.texto}</Rich></p><BlocoComando ps={t.custom.ps} cmd={t.custom.cmd} tela={t.custom.tela} /></>)
  const k = cmdCredencial(t.vars)
  return (
    <>
      <p><Rich>Abra um [[terminal|terminal]] na pasta do fap-agente e rode:</Rich></p>
      <BlocoComando ps={k.ps} cmd={k.cmd} titulo="Gravar credencial" tela={telaCredencial(t.vars)} />
      {t.nota && <p><Rich>{t.nota}</Rich></p>}
    </>
  )
}

function TesteAgora({ c }) {
  return (
    <div className="g-teste" id="teste">
      <h3 className="g-h3">Teste agora</h3>
      <FraseKiro frase={c.teste.frase} rotulo="Cole no chat do Kiro" />
      <p className="g-teste__esperado"><strong>O que deve aparecer:</strong> <Rich>{c.teste.esperado}</Rich> <span className="g-muted">(tool: <code>{c.teste.tool}</code>)</span></p>
      {c.teste.comandos && <BlocoComando ps={c.teste.comandos.ps} cmd={c.teste.comandos.cmd} titulo="Testar pelo terminal" />}
    </div>
  )
}

function TabelaErros({ c }) {
  return (
    <section id="erros" aria-labelledby="erros-titulo">
      <h2 id="erros-titulo" className="g-h2">Se der erro</h2>
      <div className="g-tabela-rolagem">
        <table className="g-tabela">
          <thead><tr><th scope="col">Sintoma</th><th scope="col">Causa</th><th scope="col">Solução</th></tr></thead>
          <tbody>
            {[...c.erros, ...ERROS_COMUNS].map((e, i) => (
              <tr key={i} className={i >= c.erros.length ? 'g-tabela__comum' : ''}>
                <td><Rich>{e.sintoma}</Rich></td>
                <td><Rich>{e.causa}</Rich></td>
                <td><Rich>{e.solucao}</Rich></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="g-fonte">As últimas linhas valem para qualquer conexão. <Link to="/guia/problemas" className="g-link">Diagnóstico de erros interativo</Link>.</p>
    </section>
  )
}

function Credencial({ c }) {
  const k = c.credencial
  return (
    <>
      <p><Rich>{k.intro}</Rich></p>
      <ol className="g-lista-num">
        {k.passos.map((p, i) => (
          <li key={i}>
            <Rich>{p.t}</Rich>
            {p.ver && <div className="g-ver"><strong>O que você vai ver:</strong> <Rich>{p.ver}</Rich></div>}
          </li>
        ))}
      </ol>
      {k.captura && <Captura tela={k.captura} />}
      {k.tipo === 'token' && <AvisoToken />}
      {k.tipo === 'rede' && <Aviso tipo="info" titulo="Usa o login da rede"><Rich>Você não precisa gerar nada. Se a sua senha de rede mudar, grave a nova com `configurar-credenciais.ps1 -Somente LDAP_PASSWORD`.</Rich></Aviso>}
      <Fonte fonte={k.fonte} />
    </>
  )
}

function ConfigurarFacil({ c }) {
  return (
    <>
      <FraseKiro frase={c.frase} />
      <p><Rich>O agente confere o que já existe (sem mostrar valores), reaproveita a sua configuração antiga, pede para você rodar o script no terminal só se faltar credencial e aprova a variável no Kiro sozinho. Ele faz uma pergunta por vez.</Rich></p>
      <h4 className="g-h4">Alternativa: configurar pelo terminal</h4>
      <Terminal c={c} />
    </>
  )
}

// ---------------------------------------------------------------- Modo avançado
function Resumo({ c }) {
  const t = c.terminal
  const k = t.vars ? cmdCredencial(t.vars) : null
  return (
    <div className="g-resumo">
      <dl className="g-resumo__dl">
        <dt>MCP</dt><dd>{c.mcps.map((m) => <code key={m.id} className="g-code-inline">{m.id}</code>)}</dd>
        <dt>Credencial</dt><dd>{AUTH_TIPOS[c.auth].rotulo}{c.variaveis.length > 0 && <> · {c.variaveis.map((v) => <code key={v} className="g-code-inline">{v}</code>)}</>}</dd>
        <dt>Onde gerar</dt><dd><Rich>{c.credencial.passos.map((p) => p.t).join(' ')}</Rich></dd>
        <dt>Teste</dt><dd><code className="g-code-inline">{c.teste.tool}</code> · "{c.teste.frase}"</dd>
      </dl>
      {c.instalar && <BlocoComando ps={c.instalar.ps} cmd={c.instalar.cmd} titulo="Instalar" />}
      {k && <BlocoComando ps={k.ps} cmd={k.cmd} titulo="Gravar credencial" />}
      {t.custom && <BlocoComando ps={t.custom.ps} titulo="Sessão do navegador" />}
      {t.aConfirmar && <Aviso tipo="confirmar"><Rich>{t.aConfirmar}</Rich></Aviso>}
      <FraseKiro frase={c.frase} rotulo="Ou peça ao agente" />
      {c.teste.comandos && <BlocoComando ps={c.teste.comandos.ps} cmd={c.teste.comandos.cmd} titulo="Testar" />}
    </div>
  )
}

// ---------------------------------------------------------------- Detalhe
export function DetalheConexao() {
  const { id } = useParams()
  const { modo } = useGuia()
  const c = getConexao(id)
  if (!c) return <NaoEncontrada />
  const i = CONEXOES.indexOf(c)
  const anterior = CONEXOES[i - 1]
  const proxima = CONEXOES[i + 1]

  const passos = [
    {
      id: 'antes',
      titulo: 'Antes de começar',
      conteudo: (
        <>
          <ul className="g-lista">{c.antes.map((a, j) => <li key={j}><Rich>{a}</Rich></li>)}</ul>
          {c.instalar && (<><p><Rich>{c.instalar.texto}</Rich></p><BlocoComando ps={c.instalar.ps} cmd={c.instalar.cmd} titulo="Instalar" /></>)}
        </>
      ),
    },
    { id: 'credencial', titulo: c.credencial.titulo, conteudo: <Credencial c={c} /> },
    { id: 'configurar', titulo: 'Passo 2 — Configurar (jeito fácil)', conteudo: <ConfigurarFacil c={c} /> },
    {
      id: 'teste',
      titulo: 'Passo 3 — Reiniciar e testar',
      conteudo: (
        <>
          <p><Rich>**Feche todas as janelas do Kiro e abra de novo.** O Windows só entrega variáveis novas a programas abertos depois que você gravou.</Rich></p>
          <TesteAgora c={c} />
        </>
      ),
    },
  ]

  return (
    <article className="g-conexao" style={{ '--cor': c.cor }}>
      <Link to="/guia/conexoes" className="g-voltar"><ArrowLeft size={14} aria-hidden="true" /> Todas as conexões</Link>
      <Cabecalho icone={c.icone} titulo={c.nome} rotulo="Tutorial de conexão">
        <p><strong>O que é:</strong> <Rich>{c.oQueE}</Rich></p>
        <p><strong>Para quem:</strong> {c.paraQuem}</p>
        <div className="g-cab__selos">
          <SeloAuth auth={c.auth} />
          {c.mcps.map((m) => <code key={m.id} className="g-code-inline">{m.id}</code>)}
          {c.perfis.map((p) => <Link key={p} to={`/guia/perfis/${p}`} className="g-tag">{nomePerfil(p)}</Link>)}
        </div>
      </Cabecalho>

      <section aria-labelledby="pedir-titulo">
        <h2 id="pedir-titulo" className="g-h2">O que você consegue pedir</h2>
        <ul className="g-exemplos">
          {c.exemplos.map((e) => <li key={e}><FraseKiro frase={e} rotulo="" /></li>)}
        </ul>
      </section>

      {c.confirmado.length > 0 && (
        <Aviso tipo="ok" titulo="Confirmado no sistema real">
          <ul className="g-lista">{c.confirmado.map((x, j) => <li key={j}><Rich>{x.dado}</Rich> <span className="g-muted">({x.fonte})</span></li>)}</ul>
        </Aviso>
      )}

      {modo === 'avancado' ? (
        <section aria-labelledby="resumo-titulo">
          <h2 id="resumo-titulo" className="g-h2">Resumo direto</h2>
          <Resumo c={c} />
        </section>
      ) : (
        <section aria-labelledby="passos-titulo">
          <h2 id="passos-titulo" className="g-h2">Passo a passo</h2>
          <Stepper grupo={`conexao:${c.id}`} passos={passos} rotulo={`Passo a passo de ${c.nome}`} />
        </section>
      )}

      <TabelaErros c={c} />

      <section aria-labelledby="cuidados-titulo">
        <h2 id="cuidados-titulo" className="g-h2">Cuidados</h2>
        <Aviso tipo="cuidado">
          <ul className="g-lista">{c.cuidados.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ul>
        </Aviso>
        {c.auth === 'token' && <AvisoToken />}
      </section>

      {c.aConfirmar.length > 0 && (
        <Aviso tipo="confirmar" titulo="Ainda a confirmar">
          <ul className="g-lista">{c.aConfirmar.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ul>
        </Aviso>
      )}

      <p className="g-fonte">Fontes no fap-agente: {c.fontes.map((f) => <code key={f} className="g-code-inline">{f}</code>)}</p>

      <nav className="g-pag" aria-label="Outras conexões">
        {anterior ? <Link to={`/guia/conexoes/${anterior.id}`} className="g-pag__link"><ArrowLeft size={14} aria-hidden="true" /> {anterior.nome}</Link> : <span />}
        {proxima && <Link to={`/guia/conexoes/${proxima.id}`} className="g-pag__link">{proxima.nome} <ArrowRight size={14} aria-hidden="true" /></Link>}
      </nav>
    </article>
  )
}
