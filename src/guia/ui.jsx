import React, { useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import * as Progress from '@radix-ui/react-progress'
import {
  Activity, BookOpen, Check, CircleHelp, Copy, Database, FileText, Gauge, Layers, ListChecks, Lock, Map,
  MessageSquare, Monitor, Rocket, Route, Search, Server, ShieldCheck, Sparkles, Stethoscope, Ticket,
  TriangleAlert, Users, Wrench, Info, Camera, Bot, Workflow, Plug, KeyRound, Compass, Newspaper, Terminal,
  GraduationCap, Network,
} from 'lucide-react'
import Rich from './Rich.jsx'
import { useGuia } from './GuiaContext.jsx'

const ICONES = {
  Activity, BookOpen, CircleHelp, Database, FileText, Gauge, Layers, ListChecks, Map, MessageSquare, Monitor,
  Rocket, Route, Search, Server, ShieldCheck, Sparkles, Stethoscope, Ticket, Users, Wrench, Bot, Workflow,
  Plug, KeyRound, Compass, Newspaper, Terminal, GraduationCap, Network, Lock,
}

export function Icone({ nome, size = 20, ...rest }) {
  const C = ICONES[nome] || CircleHelp
  return <C size={size} aria-hidden="true" {...rest} />
}

async function copiarTexto(texto) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texto)
      return true
    }
  } catch {
    // cai no método antigo
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = texto
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

export function BotaoCopiar({ texto, rotulo = 'Copiar', className = '' }) {
  const [estado, setEstado] = useState('')
  const clicar = async () => {
    const ok = await copiarTexto(texto)
    setEstado(ok ? 'Copiado' : 'Não deu para copiar')
    setTimeout(() => setEstado(''), 1800)
  }
  return (
    <button type="button" className={`g-copy ${estado === 'Copiado' ? 'g-copy--ok' : ''} ${className}`} onClick={clicar} aria-label={`${rotulo}: ${texto}`}>
      {estado === 'Copiado' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span>{estado || rotulo}</span>
      <span className="sr-only" aria-live="polite">{estado}</span>
    </button>
  )
}

// Bloco de comando. Com `ps` e `cmd`, mostra abas PowerShell × cmd (escolha lembrada).
export function BlocoComando({ ps, cmd, titulo, tela }) {
  const { shell, setShell } = useGuia()
  const temAbas = Boolean(ps && cmd)
  const corpo = (texto) => (
    <div className="g-cmd__corpo">
      <pre className="g-cmd__pre"><code>{texto}</code></pre>
      <BotaoCopiar texto={texto} className="g-cmd__copy" />
    </div>
  )
  return (
    <div className="g-cmd">
      {temAbas ? (
        <Tabs.Root value={shell} onValueChange={setShell}>
          <div className="g-cmd__barra">
            <span className="g-cmd__titulo"><Terminal size={14} aria-hidden="true" /> {titulo || 'Terminal'}</span>
            <Tabs.List className="g-cmd__abas" aria-label="Escolha o terminal">
              <Tabs.Trigger value="ps" className="g-cmd__aba">PowerShell</Tabs.Trigger>
              <Tabs.Trigger value="cmd" className="g-cmd__aba">cmd</Tabs.Trigger>
            </Tabs.List>
          </div>
          <Tabs.Content value="ps">{corpo(ps)}</Tabs.Content>
          <Tabs.Content value="cmd">{corpo(cmd)}</Tabs.Content>
        </Tabs.Root>
      ) : (
        <>
          <div className="g-cmd__barra">
            <span className="g-cmd__titulo"><Terminal size={14} aria-hidden="true" /> {titulo || 'PowerShell'}</span>
          </div>
          {corpo(ps || cmd)}
        </>
      )}
      {tela && (
        <details className="g-cmd__tela">
          <summary>O que aparece na tela</summary>
          <pre><code>{tela}</code></pre>
        </details>
      )}
    </div>
  )
}

export function Aviso({ tipo = 'info', titulo, children }) {
  const Ic = tipo === 'seguranca' ? Lock : tipo === 'cuidado' ? TriangleAlert : tipo === 'confirmar' ? CircleHelp : Info
  return (
    <div className={`g-aviso g-aviso--${tipo}`} role={tipo === 'seguranca' || tipo === 'cuidado' ? 'note' : undefined}>
      <Ic size={18} aria-hidden="true" className="g-aviso__icone" />
      <div>
        {titulo && <div className="g-aviso__titulo">{titulo}</div>}
        <div className="g-aviso__texto">{children}</div>
      </div>
    </div>
  )
}

export function AvisoToken() {
  return (
    <Aviso tipo="seguranca" titulo="Nunca cole o token no chat">
      <Rich>{'Digite o segredo só no **seu terminal**, pelo `configurar-credenciais.ps1`, ou deixe o agente reaproveitar a configuração antiga com o `migrar-credenciais-antigas.ps1`. Se colar por engano, revogue e gere outro.'}</Rich>
    </Aviso>
  )
}

export function Captura({ tela }) {
  return (
    <div className="g-captura" role="img" aria-label={`Espaço reservado para captura de tela: ${tela}`}>
      <Camera size={18} aria-hidden="true" />
      <span>captura: {tela}</span>
    </div>
  )
}

export function Fonte({ fonte }) {
  if (!fonte) return null
  return (
    <p className="g-fonte">
      Fonte: <a href={fonte.url} target="_blank" rel="noopener noreferrer">{fonte.rotulo}</a>
    </p>
  )
}

export function Barra({ valor, total, rotulo }) {
  const pct = total ? Math.round((valor / total) * 100) : 0
  return (
    <div className="g-barra">
      <Progress.Root className="g-barra__trilho" value={pct} aria-label={rotulo || 'Progresso'}>
        <Progress.Indicator className="g-barra__ind" style={{ transform: `translateX(-${100 - pct}%)` }} />
      </Progress.Root>
      <span className="g-barra__txt">{valor}/{total}</span>
    </div>
  )
}

export function FraseKiro({ frase, rotulo = 'Diga no chat do Kiro' }) {
  return (
    <div className="g-frase">
      <span className="g-frase__rotulo"><MessageSquare size={14} aria-hidden="true" /> {rotulo}</span>
      <code className="g-frase__texto">{frase}</code>
      <BotaoCopiar texto={frase} />
    </div>
  )
}

export function Cabecalho({ icone, titulo, children, rotulo }) {
  return (
    <header className="g-cab">
      {rotulo && <div className="g-cab__rotulo">{rotulo}</div>}
      <h1 className="g-cab__titulo">{icone && <Icone nome={icone} size={28} />} {titulo}</h1>
      {children && <div className="g-cab__sub">{children}</div>}
    </header>
  )
}
