import React, { useEffect, useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Command } from 'cmdk'
import Fuse from 'fuse.js'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { CONEXOES, ERROS_COMUNS } from '../data/guia/conexoes.js'
import { SKILLS, GRUPOS_SKILL } from '../data/guia/skills.js'
import { FLUXOS } from '../data/guia/fluxos.js'
import { SINTOMAS, FAQ } from '../data/guia/erros.js'
import { GLOSSARIO } from '../data/guia/glossario.js'
import { PERFIS } from '../data/guia/perfis.js'
import { PAGINAS } from './rotas.js'

const limpar = (s) => String(s || '').replace(/[`*[\]{}|]/g, '')

function montarIndice() {
  const itens = []
  PAGINAS.forEach((p) => itens.push({ tipo: 'Página', titulo: p.titulo, texto: '', para: p.path }))
  CONEXOES.forEach((c) => {
    itens.push({ tipo: 'Conexão', titulo: c.nome, texto: limpar(c.oQueE) + ' ' + c.mcps.map((m) => m.id).join(' ') + ' ' + c.variaveis.join(' '), para: `/guia/conexoes/${c.id}` })
    c.exemplos.forEach((e) => itens.push({ tipo: 'Comando', titulo: e, texto: c.nome, para: `/guia/conexoes/${c.id}` }))
    c.erros.forEach((e) => itens.push({ tipo: 'Erro', titulo: limpar(e.sintoma), texto: `${c.nome} ${limpar(e.causa)}`, para: `/guia/conexoes/${c.id}#erros` }))
  })
  const grupos = Object.fromEntries(GRUPOS_SKILL.map((g) => [g.id, g.rotulo]))
  SKILLS.forEach((s) => {
    itens.push({ tipo: 'Skill', titulo: s.id, texto: limpar(s.oQueFaz) + ' ' + grupos[s.grupo], para: `/guia/skills#${s.id}` })
    s.gatilhos.forEach((g) => itens.push({ tipo: 'Comando', titulo: g, texto: s.id, para: `/guia/skills#${s.id}` }))
  })
  FLUXOS.forEach((f) => itens.push({ tipo: 'Fluxo', titulo: f.nome, texto: limpar(f.resumo), para: `/guia/fluxos/${f.id}` }))
  PERFIS.forEach((p) => itens.push({ tipo: 'Perfil', titulo: p.nome, texto: p.resumo, para: `/guia/perfis/${p.id}` }))
  SINTOMAS.forEach((s) => itens.push({ tipo: 'Erro', titulo: limpar(s.rotulo), texto: limpar(s.causa), para: `/guia/problemas#${s.id}` }))
  ERROS_COMUNS.forEach((e) => itens.push({ tipo: 'Erro', titulo: limpar(e.sintoma), texto: limpar(e.causa), para: '/guia/problemas' }))
  FAQ.forEach((f) => itens.push({ tipo: 'Pergunta', titulo: f.p, texto: limpar(f.r), para: '/guia/problemas' }))
  Object.entries(GLOSSARIO).forEach(([id, g]) => itens.push({ tipo: 'Glossário', titulo: g.termo, texto: limpar(g.def), para: `/guia/glossario#${id}` }))
  return itens
}

export default function Busca({ aberto, setAberto }) {
  const navegar = useNavigate()
  const [q, setQ] = useState('')
  const indice = useMemo(montarIndice, [])
  const fuse = useMemo(() => new Fuse(indice, { keys: [{ name: 'titulo', weight: 2 }, 'texto', 'tipo'], threshold: 0.35, ignoreLocation: true }), [indice])

  useEffect(() => {
    const tecla = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setAberto((v) => !v)
      }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [setAberto])

  useEffect(() => { if (!aberto) setQ('') }, [aberto])

  const resultados = q.trim() ? fuse.search(q.trim(), { limit: 30 }).map((r) => r.item) : PAGINAS.map((p) => ({ tipo: 'Página', titulo: p.titulo, para: p.path }))

  const ir = (para) => {
    setAberto(false)
    navegar(para)
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={setAberto}>
      <Dialog.Portal>
        <Dialog.Overlay className="g-dialog__fundo" />
        <Dialog.Content className="g-busca" aria-describedby="g-busca-desc">
          <Dialog.Title className="sr-only">Buscar no guia</Dialog.Title>
          <Dialog.Description id="g-busca-desc" className="sr-only">Procure conexão, skill, comando ou erro. Use as setas e Enter.</Dialog.Description>
          <Command shouldFilter={false} label="Buscar no guia" className="g-busca__cmd">
            <div className="g-busca__campo">
              <Search size={18} aria-hidden="true" />
              <Command.Input value={q} onValueChange={setQ} placeholder="Conexão, skill, comando ou erro… (ex.: 401, Zabbix, triagem)" />
              <kbd>Esc</kbd>
            </div>
            <Command.List className="g-busca__lista">
              <Command.Empty className="g-busca__vazio">Nada encontrado. Tente outra palavra.</Command.Empty>
              {resultados.map((r, i) => (
                <Command.Item key={`${r.para}-${r.titulo}-${i}`} value={`${r.para}-${r.titulo}-${i}`} onSelect={() => ir(r.para)} className="g-busca__item">
                  <span className="g-busca__tipo">{r.tipo}</span>
                  <span className="g-busca__titulo">{r.titulo}</span>
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
