import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw, SkipForward, Terminal } from 'lucide-react'
import { SIMULADOR } from '../data/guia/paginas.js'

// Simulação animada da conversa "quero conectar no Sonar" (roteiro da skill fap-conectar).
export default function Simulador() {
  const reduzir = useReducedMotion()
  const [n, setN] = useState(1)
  const [tocando, setTocando] = useState(false)
  const fim = n >= SIMULADOR.length
  const caixa = useRef(null)

  useEffect(() => {
    if (!tocando || fim) { if (fim) setTocando(false); return undefined }
    const t = setTimeout(() => setN((v) => v + 1), reduzir ? 600 : 1500)
    return () => clearTimeout(t)
  }, [tocando, n, fim, reduzir])

  useEffect(() => {
    const el = caixa.current
    if (el) el.scrollTop = el.scrollHeight
  }, [n])

  return (
    <div className="g-sim">
      <div className="g-sim__barra">
        <span className="g-sim__titulo">Simulação: "quero conectar no Sonar"</span>
        <div className="g-sim__ctrl">
          <button type="button" className="g-btn-icone" onClick={() => setTocando((v) => !v)} disabled={fim} aria-label={tocando ? 'Pausar' : 'Reproduzir'}>
            {tocando ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" className="g-btn-icone" onClick={() => setN((v) => Math.min(v + 1, SIMULADOR.length))} disabled={fim} aria-label="Próxima mensagem">
            <SkipForward size={16} aria-hidden="true" />
          </button>
          <button type="button" className="g-btn-icone" onClick={() => { setN(1); setTocando(false) }} aria-label="Recomeçar">
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="g-sim__msgs" ref={caixa} aria-live="polite">
        <AnimatePresence initial={false}>
          {SIMULADOR.slice(0, n).map((m, i) => (
            <motion.div
              key={i}
              className={`g-sim__msg g-sim__msg--${m.de}`}
              initial={reduzir ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {m.de === 'acao' ? (
                <span className="g-sim__acao"><Terminal size={13} aria-hidden="true" /> O agente roda: <code>{m.texto}</code></span>
              ) : (
                <>
                  <span className="g-sim__quem">{m.de === 'voce' ? 'Você' : 'FAP-AGENTE'}</span>
                  <span className="g-sim__texto">{m.texto}</span>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="g-sim__nota">Ilustração baseada no fluxo da skill <code>fap-conectar</code>. As respostas reais variam com o que já está configurado na sua máquina.</p>
    </div>
  )
}
