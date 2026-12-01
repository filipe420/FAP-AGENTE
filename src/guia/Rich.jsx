import React, { useState } from 'react'
import * as Tooltip from '@radix-ui/react-tooltip'
import { GLOSSARIO } from '../data/guia/glossario.js'
import { useGuia } from './GuiaContext.jsx'

// Termo do glossário: tooltip no modo iniciante, texto simples no avançado.
export function Termo({ id, children }) {
  const { modo } = useGuia()
  const [aberto, setAberto] = useState(false)
  const g = GLOSSARIO[id]
  if (!g || modo === 'avancado') return <>{children}</>
  // Controlado: além de hover/foco, Enter, Espaço ou toque alternam (o Radix fecha ao rolar a página).
  const alternar = (e) => { e.preventDefault(); setAberto((v) => !v) }
  return (
    <Tooltip.Root delayDuration={150} open={aberto} onOpenChange={setAberto}>
      <Tooltip.Trigger asChild>
        <button type="button" className="g-term" onClick={alternar} aria-label={`${children}: ${g.def.replace(/`/g, '')}`}>
          {children}
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="g-tooltip" sideOffset={6} collisionPadding={12}>
          <strong>{g.termo}.</strong> {g.def.replace(/`/g, '')}
          <Tooltip.Arrow className="g-tooltip__arrow" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

const PADRAO = /(\[\[[^\]]+\]\]|`[^`]+`|\*\*[^*]+\*\*|\{\{a (?:confirmar|definir)\}\}|https?:\/\/[^\s)`"]+)/g

// Texto com markup simples: `código`, **negrito**, [[termo|texto]], {{a confirmar}} e URLs.
export default function Rich({ children, as: Tag = 'span', className }) {
  const texto = String(children ?? '')
  const partes = []
  let ultimo = 0
  let m
  let k = 0
  PADRAO.lastIndex = 0
  while ((m = PADRAO.exec(texto)) !== null) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    let s = m[0]
    if (s.startsWith('[[')) {
      const [id, rotulo] = s.slice(2, -2).split('|')
      partes.push(<Termo key={k++} id={id}>{rotulo || GLOSSARIO[id]?.termo || id}</Termo>)
    } else if (s.startsWith('`')) {
      partes.push(<code key={k++} className="g-code-inline">{s.slice(1, -1)}</code>)
    } else if (s.startsWith('**')) {
      partes.push(<strong key={k++}>{s.slice(2, -2)}</strong>)
    } else if (s.startsWith('{{')) {
      partes.push(<mark key={k++} className="g-aconfirmar">{s}</mark>)
    } else {
      let resto = ''
      const fim = s.match(/[.,;:]+$/)
      if (fim) { resto = fim[0]; s = s.slice(0, -resto.length) }
      partes.push(<a key={k++} href={s} target="_blank" rel="noopener noreferrer" className="g-link">{s}</a>)
      if (resto) partes.push(resto)
    }
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return <Tag className={className}>{partes}</Tag>
}
