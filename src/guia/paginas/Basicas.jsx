import React from 'react'
import { Link } from 'react-router-dom'
import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown, CircleCheck, CircleX, CircleDashed, RotateCcw } from 'lucide-react'
import { CONEXOES, CHECKLIST, AUTH_TIPOS, cmdCredencial } from '../../data/guia/conexoes.js'
import { COMECAR, CREDENCIAIS, DIAGNOSTICO } from '../../data/guia/paginas.js'
import { VERSAO } from '../../data/guia/novidades.js'
import { useGuia } from '../GuiaContext.jsx'
import Rich from '../Rich.jsx'
import Stepper from '../Stepper.jsx'
import Trilha from '../Trilha.jsx'
import Simulador from '../Simulador.jsx'
import MapaVisual from '../Mapa.jsx'
import { PAGINAS } from '../rotas.js'
import { Aviso, AvisoToken, Barra, BlocoComando, Cabecalho, Captura, FraseKiro, Icone } from '../ui.jsx'

// ---------------------------------------------------------------- Início do guia
export function Inicio() {
  const { progresso, modo } = useGuia()
  const feitas = CONEXOES.filter((c) => (progresso[`conexao:${c.id}`] || []).length >= 4).length
  return (
    <>
      <Cabecalho icone="Compass" titulo="Guia do FAP-AGENTE" rotulo={`Versão ${VERSAO}`}>
        <p>Tutoriais passo a passo para instalar, conectar e usar o FAP-AGENTE no dia a dia da equipe FAP.</p>
        <p className="g-muted">
          Modo atual: <strong>{modo === 'avancado' ? 'Já sei o que estou fazendo' : 'Sou iniciante'}</strong>. Troque no topo da página. Busque qualquer coisa com <kbd>Ctrl</kbd> + <kbd>K</kbd>.
        </p>
      </Cabecalho>

      <div className="g-progresso-geral">
        <span>Conexões configuradas neste navegador</span>
        <Barra valor={feitas} total={CONEXOES.length} rotulo={`${feitas} de ${CONEXOES.length} conexões configuradas`} />
      </div>

      <Trilha />

      <h2 className="g-h2">Todas as seções</h2>
      <div className="g-cards g-cards--secoes">
        {PAGINAS.filter((p) => p.path !== '/guia').map((p) => (
          <Link key={p.path} to={p.path} className="g-card g-card--secao">
            <span className="g-card__icone"><Icone nome={p.icone} size={20} /></span>
            <span className="g-card__titulo">{p.titulo}</span>
            <span className="g-muted g-card__grupo">{p.grupo}</span>
          </Link>
        ))}
      </div>

      <h2 className="g-h2">Como é configurar uma conexão</h2>
      <Simulador />
    </>
  )
}

// ---------------------------------------------------------------- Começar aqui
export function Comecar() {
  const { modo } = useGuia()
  const passos = COMECAR.passos.map((p) => ({
    id: p.id,
    titulo: p.titulo,
    conteudo: (
      <>
        {modo !== 'avancado' && p.oQueE && <p className="g-oque"><Rich>{p.oQueE}</Rich></p>}
        <ul className="g-lista">{p.itens.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>
        {p.cmd && <BlocoComando ps={p.cmd.ps} cmd={p.cmd.cmd} />}
        {p.frase && <FraseKiro frase={p.frase} />}
        {modo !== 'avancado' && p.ver && <div className="g-ver"><strong>O que você vai ver:</strong> <Rich>{p.ver}</Rich></div>}
        {modo !== 'avancado' && p.captura && <Captura tela={p.captura} />}
        {p.link && <Link to={p.link.para} className="g-link">{p.link.texto}</Link>}
      </>
    ),
  }))
  return (
    <>
      <Cabecalho icone="GraduationCap" titulo="Começar aqui" rotulo="Do zero">
        <p><Rich>{COMECAR.intro}</Rich></p>
      </Cabecalho>
      <Stepper grupo="comecar" passos={passos} rotulo="Primeiros passos" />
      <Aviso tipo="info" titulo="Já usa o FAP-AGENTE?"><Rich>{COMECAR.retorno}</Rich></Aviso>
      <AvisoToken />
    </>
  )
}

// ---------------------------------------------------------------- Credenciais
export function Credenciais() {
  const g = cmdCredencial(CREDENCIAIS.gravar.vars)
  const t = cmdCredencial(CREDENCIAIS.trocar.vars)
  return (
    <>
      <Cabecalho icone="KeyRound" titulo="Credenciais e segurança" rotulo="Conexões">
        <p>Como o FAP-AGENTE guarda senhas e tokens, e o que fazer em cada situação.</p>
      </Cabecalho>

      <section aria-labelledby="como-guarda">
        <h2 id="como-guarda" className="g-h2">Como o FAP-AGENTE guarda as credenciais</h2>
        <ul className="g-lista">{CREDENCIAIS.como.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>
        <div className="g-tabela-rolagem">
          <table className="g-tabela">
            <caption className="sr-only">Variáveis de credencial do FAP-AGENTE</caption>
            <thead><tr><th scope="col">Variável</th><th scope="col">É segredo?</th><th scope="col">Usada por</th><th scope="col">De onde vem</th></tr></thead>
            <tbody>
              {CREDENCIAIS.variaveis.map((v) => (
                <tr key={v.nome}>
                  <td><code className="g-code-inline">{v.nome}</code></td>
                  <td>{v.segredo ? 'Sim' : 'Não'}</td>
                  <td>{v.usadoPor}</td>
                  <td>{v.conexao ? <Link to={`/guia/conexoes/${v.conexao}`} className="g-link">{v.origem}</Link> : v.origem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="reaproveitar">
        <h2 id="reaproveitar" className="g-h2">1. Reaproveitar a configuração antiga</h2>
        <p><Rich>{CREDENCIAIS.migrar.texto}</Rich></p>
        <BlocoComando ps={CREDENCIAIS.migrar.ps} cmd={CREDENCIAIS.migrar.cmd} titulo="Reaproveitar" />
        <ul className="g-lista">{CREDENCIAIS.migrar.origens.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>
      </section>

      <section aria-labelledby="gravar">
        <h2 id="gravar" className="g-h2">2. Gravar um token novo</h2>
        <p><Rich>{CREDENCIAIS.gravar.texto}</Rich></p>
        <BlocoComando ps={g.ps} cmd={g.cmd} titulo="Gravar credencial" />
        <p><Rich>Troque `SONAR_TOKEN` pela variável que precisar: `ZABBIX_TOKEN` · `LDAP_USERNAME,LDAP_PASSWORD` · `TEAMS_WEBHOOKS` · `JENKINS_TOKEN` · `UCD_TOKEN`. Sem `-Somente`, o script pergunta por todas.</Rich></p>
      </section>

      <section aria-labelledby="trocar">
        <h2 id="trocar" className="g-h2">3. Trocar uma senha que mudou</h2>
        <p><Rich>{CREDENCIAIS.trocar.texto}</Rich></p>
        <BlocoComando ps={t.ps} cmd={t.cmd} titulo="Trocar senha de rede" />
        <Aviso tipo="confirmar"><Rich>{CREDENCIAIS.trocar.obs}</Rich></Aviso>
      </section>

      <section aria-labelledby="aprovar">
        <h2 id="aprovar" className="g-h2">4. Aprovar no Kiro e reiniciar</h2>
        <p><Rich>Os dois scripts acima já aprovam sozinhos. Se precisar aprovar à mão:</Rich></p>
        <BlocoComando ps={String.raw`.\scripts\aprovar-variaveis-kiro.ps1 -Nomes SONAR_TOKEN`} cmd={String.raw`powershell -NoProfile -ExecutionPolicy Bypass -Command "& .\scripts\aprovar-variaveis-kiro.ps1 -Nomes SONAR_TOKEN"`} titulo="Aprovar variável" />
        <p><Rich>Ou no Kiro: **Settings → "Mcp Approved Env Vars"** → adicionar o nome. Depois, **feche todas as janelas do Kiro e abra de novo**.</Rich></p>
      </section>

      <section aria-labelledby="nunca">
        <h2 id="nunca" className="g-h2">Por que nunca colar token no chat</h2>
        <Aviso tipo="seguranca" titulo="O chat não é lugar de segredo">
          <ul className="g-lista">{CREDENCIAIS.nuncaNoChat.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ul>
        </Aviso>
      </section>

      <section aria-labelledby="colei">
        <h2 id="colei" className="g-h2">Colei por engano. E agora?</h2>
        <ol className="g-lista-num">{CREDENCIAIS.colei.map((x, i) => <li key={i}><Rich>{x}</Rich></li>)}</ol>
      </section>
    </>
  )
}

// ---------------------------------------------------------------- Minhas conexões
const STATUS = [
  { id: 'ok', rotulo: 'Funciona', Ic: CircleCheck },
  { id: 'erro', rotulo: 'Com problema', Ic: CircleX },
  { id: 'pular', rotulo: 'Não uso / desligada', Ic: CircleDashed },
]

export function MinhasConexoes() {
  const { checklist, marcarConexao, zerarChecklist } = useGuia()
  const cont = (s) => CHECKLIST.filter((c) => checklist[c.id] === s).length
  return (
    <>
      <Cabecalho icone="ListChecks" titulo='"Minhas conexões"' rotulo="Diagnóstico">
        <p><Rich>{DIAGNOSTICO.intro}</Rich></p>
      </Cabecalho>
      <FraseKiro frase="minhas conexões" />
      <FraseKiro frase="testar conexões" rotulo="Para testar também" />
      <p><Rich>Pelo terminal, na pasta do fap-agente (todas, ou só uma com `-Conexao`):</Rich></p>
      <BlocoComando ps={DIAGNOSTICO.comando.ps} cmd={DIAGNOSTICO.comando.cmd} titulo="Diagnóstico (só leitura)" />
      <Captura tela="Terminal: tabela do diagnosticar-conexoes.ps1" />

      <section aria-labelledby="check-titulo">
        <div className="g-check__topo">
          <h2 id="check-titulo" className="g-h2">Seu checklist das 16 conexões</h2>
          <div className="g-check__resumo" aria-live="polite">
            <span>✅ {cont('ok')}</span><span>❌ {cont('erro')}</span><span>⏭️ {cont('pular')}</span>
            <button type="button" className="g-btn-link" onClick={zerarChecklist}><RotateCcw size={14} aria-hidden="true" /> Limpar</button>
          </div>
        </div>
        <p className="g-muted">Marque o que o diagnóstico mostrou. Fica salvo só neste navegador.</p>
        <ul className="g-check">
          {CHECKLIST.map((c) => {
            const atual = checklist[c.id]
            return (
              <li key={c.id} className={`g-check__item g-check__item--${atual || 'nada'}`}>
                <div className="g-check__nome">
                  <strong>{c.rotulo}</strong>
                  <span className="g-muted">{AUTH_TIPOS[c.auth].rotulo}</span>
                </div>
                <div className="g-check__botoes" role="group" aria-label={`Status de ${c.rotulo}`}>
                  {STATUS.map(({ id, rotulo, Ic }) => (
                    <button key={id} type="button" className={`g-check__btn g-check__btn--${id} ${atual === id ? 'g-check__btn--on' : ''}`} aria-pressed={atual === id} onClick={() => marcarConexao(c.id, atual === id ? null : id)}>
                      <Ic size={16} aria-hidden="true" /> <span>{rotulo}</span>
                    </button>
                  ))}
                </div>
                {atual === 'erro' && <Link to={`/guia/conexoes/${c.tutorial}`} className="g-link g-check__link">Abrir o tutorial e a tabela de erros →</Link>}
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="ler-titulo">
        <h2 id="ler-titulo" className="g-h2">Como ler a tabela do diagnóstico</h2>
        <Accordion.Root type="multiple" className="g-acc">
          {DIAGNOSTICO.colunas.map((col) => (
            <Accordion.Item key={col.col} value={col.col} className="g-acc__item">
              <Accordion.Header asChild><h3 className="g-acc__h">
                <Accordion.Trigger className="g-acc__trigger">Coluna "{col.col}" <ChevronDown size={16} aria-hidden="true" /></Accordion.Trigger>
              </h3></Accordion.Header>
              <Accordion.Content className="g-acc__conteudo">
                <dl className="g-dl">
                  {col.valores.map((v) => (<React.Fragment key={v.v}><dt><code className="g-code-inline">{v.v}</code></dt><dd><Rich>{v.s}</Rich></dd></React.Fragment>))}
                </dl>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        <p><Link to="/guia/problemas" className="g-link">Deu erro? Abra o diagnóstico de erros →</Link></p>
      </section>
    </>
  )
}

// ---------------------------------------------------------------- Mapa
export function PaginaMapa() {
  return (
    <>
      <Cabecalho icone="Network" titulo="Mapa das conexões" rotulo="Visão geral">
        <p>Quais sistemas existem, quais perfis usam cada um e o que precisa de token, de login da rede ou de sessão do navegador.</p>
      </Cabecalho>
      <MapaVisual />
    </>
  )
}
