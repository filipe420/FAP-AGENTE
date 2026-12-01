# site-fap-agente

Site de apresentação do FAP-AGENTE e **guia da equipe** (tutoriais de cada conexão, credenciais,
perfis, skills, agentes, fluxos, LIA, problemas comuns e novidades).

Vite 5 + React 18, página única com rotas por hash (`#/` e `#/guia/...`). Funciona em qualquer
hospedagem estática, sem configurar o servidor.

## Node 20 sem mexer no Node da máquina

O Vite 5 exige Node ≥ 18. Nesta máquina o Node padrão é o 14 (e deve continuar assim). Existe um
Node 20 portátil em `C:\dev\tools\node20`, fora do PATH.

### Build (antes de cada deploy)

```cmd
build-node20.cmd
```

O script põe o Node 20 no PATH **só durante a execução** (`setlocal`) e roda `npm install` e
`npm run build`. Não altera o PATH permanente, o nvm nem as variáveis de ambiente. O resultado fica
em `dist/`.

Equivale a:

```cmd
cmd /c "set PATH=C:\dev\tools\node20;%PATH% && cd /d C:\dev\projetos\prevnet\site-fap-agente && npm install && npm run build"
```

### Ver localmente

```cmd
cmd /c "set PATH=C:\dev\tools\node20;%PATH% && cd /d C:\dev\projetos\prevnet\site-fap-agente && npm run dev"
```

Abra `http://localhost:3001/` (apresentação) e `http://localhost:3001/#/guia` (guia).
Para conferir o build de produção: troque `npm run dev` por `npm run preview` (mesma porta).

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Página de apresentação | `src/Landing.jsx` + `src/sections/` |
| Dados da apresentação (atualizados pelo hook do fap-agente) | `src/data/capabilities.js`, `src/data/integrations.js` |
| **Conteúdo do guia** (editar aqui) | `src/data/guia/*.js` |
| Componentes e páginas do guia | `src/guia/` (carregado sob demanda) |
| Versão exibida no Nav, Footer e guia | `src/data/guia/novidades.js` (`VERSAO`) |

### Conteúdo do guia (`src/data/guia/`)

| Arquivo | Conteúdo |
|---|---|
| `conexoes.js` | Um tutorial por conexão (15 tutoriais, 16 conexões no checklist) |
| `perfis.js` | Perfis, comandos do dia a dia e trilhas do assistente "O que você quer fazer?" |
| `skills.js` | Catálogo de skills por grupo |
| `fluxos.js` | Fluxos completos, agentes e execução em lote |
| `paginas.js` | Começar aqui, credenciais, "minhas conexões", LIA e roteiro do simulador |
| `erros.js` | Diagnóstico de erros e perguntas frequentes |
| `glossario.js` | Termos com tooltip no modo iniciante |
| `novidades.js` | Versão atual e histórico (resumo do `CHANGELOG.json`) |

Markup aceito nos textos: `` `código` ``, `**negrito**`, `[[termo-do-glossario|texto]]` e
`{{a confirmar}}` (aparece destacado).

### Hook de sincronização do fap-agente

O hook `sincronizar-site-fap-agente` só escreve em `src/data/capabilities.js` e
`src/data/integrations.js`. O guia não usa esses arquivos, então não há conflito. Ao sair versão
nova do fap-agente, atualize também `src/data/guia/novidades.js` (o hook não toca nele).

## Regras de conteúdo

- Nada inventado: todo passo, comando e nome de tela vem do fap-agente ou da documentação oficial
  do produto (citada no tutorial). Lacuna = `{{a confirmar}}`.
- Nenhum segredo, login real ou caminho com nome de usuário (use `%USERPROFILE%` ou `<seu-usuario>`).
- Todo tutorial deixa claro: o token **nunca** vai no chat; vai no terminal pelo
  `configurar-credenciais.ps1`, ou o agente reaproveita a configuração antiga com o
  `migrar-credenciais-antigas.ps1`.
