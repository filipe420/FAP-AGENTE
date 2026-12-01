import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ler, gravar } from './storage.js'

const Ctx = createContext(null)

function temaInicial() {
  const salvo = ler('tema', null)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
  } catch {
    return 'claro'
  }
}

export function GuiaProvider({ children }) {
  const [modo, setModoState] = useState(() => ler('modo', 'iniciante'))
  const [tema, setTemaState] = useState(temaInicial)
  const [shell, setShellState] = useState(() => ler('shell', 'ps'))
  const [progresso, setProgresso] = useState(() => ler('progresso', {}))
  const [checklist, setChecklist] = useState(() => ler('checklist', {}))

  const setModo = useCallback((m) => { setModoState(m); gravar('modo', m) }, [])
  const setTema = useCallback((t) => { setTemaState(t); gravar('tema', t) }, [])
  const setShell = useCallback((s) => { setShellState(s); gravar('shell', s) }, [])

  // O tema vale também para tooltips e diálogos, que o Radix renderiza fora da árvore do guia.
  useEffect(() => {
    const raiz = document.documentElement
    raiz.setAttribute('data-guia-tema', tema)
    return () => raiz.removeAttribute('data-guia-tema')
  }, [tema])

  const marcarPasso = useCallback((grupo, passo, feito) => {
    setProgresso((atual) => {
      const lista = new Set(atual[grupo] || [])
      if (feito) lista.add(passo)
      else lista.delete(passo)
      const novo = { ...atual, [grupo]: [...lista] }
      gravar('progresso', novo)
      return novo
    })
  }, [])

  const zerarGrupo = useCallback((grupo) => {
    setProgresso((atual) => {
      const novo = { ...atual }
      delete novo[grupo]
      gravar('progresso', novo)
      return novo
    })
  }, [])

  const marcarConexao = useCallback((id, status) => {
    setChecklist((atual) => {
      const novo = { ...atual }
      if (status) novo[id] = status
      else delete novo[id]
      gravar('checklist', novo)
      return novo
    })
  }, [])

  const zerarChecklist = useCallback(() => { setChecklist({}); gravar('checklist', {}) }, [])

  const valor = useMemo(
    () => ({ modo, setModo, tema, setTema, shell, setShell, progresso, marcarPasso, zerarGrupo, checklist, marcarConexao, zerarChecklist }),
    [modo, setModo, tema, setTema, shell, setShell, progresso, marcarPasso, zerarGrupo, checklist, marcarConexao, zerarChecklist]
  )
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export function useGuia() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useGuia fora do GuiaProvider')
  return v
}
