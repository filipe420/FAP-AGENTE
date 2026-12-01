// Páginas do guia (menu lateral, busca e títulos das trilhas).
import { CONEXOES } from '../data/guia/conexoes.js'
import { PERFIS } from '../data/guia/perfis.js'
import { FLUXOS } from '../data/guia/fluxos.js'

export const PAGINAS = [
  { path: '/guia', titulo: 'Início do guia', icone: 'Compass', grupo: 'Começo' },
  { path: '/guia/comecar', titulo: 'Começar aqui', icone: 'GraduationCap', grupo: 'Começo' },
  { path: '/guia/conexoes', titulo: 'Conexões', icone: 'Plug', grupo: 'Conexões' },
  { path: '/guia/mapa', titulo: 'Mapa das conexões', icone: 'Network', grupo: 'Conexões' },
  { path: '/guia/credenciais', titulo: 'Credenciais e segurança', icone: 'KeyRound', grupo: 'Conexões' },
  { path: '/guia/minhas-conexoes', titulo: '"Minhas conexões"', icone: 'ListChecks', grupo: 'Conexões' },
  { path: '/guia/perfis', titulo: 'Funcionalidades por perfil', icone: 'Users', grupo: 'Uso' },
  { path: '/guia/skills', titulo: 'Skills', icone: 'Sparkles', grupo: 'Uso' },
  { path: '/guia/agentes', titulo: 'Agentes e lote', icone: 'Bot', grupo: 'Uso' },
  { path: '/guia/fluxos', titulo: 'Fluxos completos', icone: 'Workflow', grupo: 'Uso' },
  { path: '/guia/lia', titulo: 'Usar na LIA', icone: 'Terminal', grupo: 'Uso' },
  { path: '/guia/problemas', titulo: 'Problemas comuns', icone: 'Stethoscope', grupo: 'Ajuda' },
  { path: '/guia/glossario', titulo: 'Glossário', icone: 'BookOpen', grupo: 'Ajuda' },
  { path: '/guia/novidades', titulo: 'Novidades', icone: 'Newspaper', grupo: 'Ajuda' },
]

export function tituloDe(path) {
  const p = PAGINAS.find((x) => x.path === path)
  if (p) return p.titulo
  const [, , tipo, id] = path.split('/')
  if (tipo === 'conexoes') return CONEXOES.find((c) => c.id === id)?.nome || id
  if (tipo === 'perfis') return 'Perfil: ' + (PERFIS.find((c) => c.id === id)?.nome || id)
  if (tipo === 'fluxos') return 'Fluxo: ' + (FLUXOS.find((c) => c.id === id)?.nome || id)
  return path
}
