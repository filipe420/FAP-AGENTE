// Conteúdo das páginas Começar, Credenciais, Minhas conexões, LIA e o roteiro do simulador.
// Fonte: README.md (Guia do Zero Absoluto), onboarding-wizard.md, scripts/*.ps1,
// .kiro/skills/fap-conectar, docs/LIA-COMO-USAR.md, AGENTS.md.

export const COMECAR = {
  intro: 'Do zero até o agente configurado para o seu perfil. Faça um passo por vez e marque como feito.',
  passos: [
    {
      id: 'kiro',
      titulo: 'Instalar o Kiro',
      oQueE: 'O [[kiro|Kiro]] é o editor com agente de IA onde o FAP-AGENTE roda.',
      itens: ['Baixe em https://kiro.dev/downloads o instalador `Kiro-Setup-x.x.x.exe`.', 'Execute e siga o assistente com as opções padrão.', 'Entre com AWS Builder ID, Google ou GitHub.'],
      ver: 'A tela inicial do Kiro com o painel de chat.',
      captura: 'Kiro: tela inicial depois do login',
    },
    {
      id: 'vpn',
      titulo: 'Conectar na VPN',
      oQueE: 'A [[vpn|VPN]] liga seu computador à rede interna Prevnet. Sem ela, nada interno responde.',
      itens: ['Conecte no Cisco AnyConnect ou FortiClient, na VPN **Prevnet**, antes de qualquer outro passo.'],
    },
    {
      id: 'git',
      titulo: 'Instalar o Git',
      oQueE: 'O Git baixa e versiona o código.',
      itens: ['Baixe em https://git-scm.com/download/win e instale com as opções padrão.', 'Feche e abra o terminal depois.'],
      cmd: { ps: 'git --version' },
    },
    {
      id: 'pasta',
      titulo: 'Criar a pasta de projetos',
      itens: ['Padrão recomendado: `C:\\dev\\projetos`.'],
      cmd: { ps: String.raw`New-Item -ItemType Directory -Force C:\dev\projetos`, cmd: String.raw`mkdir C:\dev\projetos` },
    },
    {
      id: 'clonar',
      titulo: 'Clonar os repositórios',
      itens: ['Abra um [[terminal|terminal]] em `C:\\dev\\projetos` com a VPN ligada.', 'O endereço do repositório do fap-agente no SCM: {{a confirmar}} (peça ao responsável pelo kit).'],
      cmd: { ps: String.raw`git clone https://scm.prevnet/fap/fap-backend.git
git clone https://scm.prevnet/fap/fap-frontend.git
git clone https://scm.prevnet/fap/fap-gateway.git
git clone <endereço do repositório fap-agente>` },
    },
    {
      id: 'abrir',
      titulo: 'Abrir no Kiro',
      itens: ['**File → Open Folder** e escolha `C:\\dev\\projetos`.', 'Salve: **File → Save Workspace As…** com o nome `fap-workspace`.', 'Abra a ferramenta sempre na raiz do repositório: numa subpasta, parte do steering não é lido.', 'Na primeira vez, o Kiro pode pedir para confiar na pasta e aprovar os servidores MCP: aceite.'],
      captura: 'Kiro: File → Save Workspace As',
    },
    {
      id: 'ola',
      titulo: 'Dizer "olá fap-agente"',
      itens: ['No chat do Kiro, escreva `olá fap-agente`.', 'Sem `mcp.json`, o agente abre o wizard completo. Com `mcp.json`, mostra o status das conexões e pergunta o que você quer fazer.', 'O wizard faz uma pergunta por vez: nome, login da rede e perfil.'],
      ver: '"🚀 Olá! Eu sou o FAP-AGENTE…" e a pergunta do seu nome.',
      frase: 'olá fap-agente',
    },
    {
      id: 'perfil',
      titulo: 'Escolher o perfil',
      itens: ['Responda com o número: 1 Backend, 2 Frontend, 3 Fullstack, 4 Especificador/Analista, 5 QA/Testador, 6 Tech Lead/Gestor.', 'O agente confere sozinho o que o perfil precisa (Git, Java 21, Maven, Python, Node.js) e orienta a instalar o que faltar.', 'Credenciais: o agente reaproveita o que já existe e pede para você digitar no terminal só o que faltar. **Nunca no chat.**'],
      link: { para: '/guia/perfis', texto: 'Ver o que cada perfil faz' },
    },
  ],
  retorno: 'Já configurou antes? Diga "olá fap-agente" e o agente mostra o status das conexões. Para ver tudo: "minhas conexões". Para trocar de perfil: "trocar perfil".',
}

export const CREDENCIAIS = {
  como: [
    'Cada segredo vira uma [[variavel-ambiente|variável de ambiente]] **do seu usuário do Windows** (escopo User). Ela fica fora de qualquer repositório.',
    'No `mcp.json` aparece só o nome entre `${…}`, por exemplo `"SONAR_TOKEN": "${SONAR_TOKEN}"`.',
    'O Kiro só repassa a variável se o nome estiver aprovado em "Mcp Approved Env Vars". O fap-agente [[aprovacao|aprova sozinho]] pelo `aprovar-variaveis-kiro.ps1` (guarda só o nome e faz backup do `settings.json`).',
    'O Windows só entrega variáveis novas a programas abertos depois: por isso você **fecha e abre o Kiro**.',
  ],
  variaveis: [
    { nome: 'LDAP_USERNAME', segredo: false, usadoPor: 'ALM CCM, ELK Dataprev, AppDynamics', origem: 'Seu usuário de rede' },
    { nome: 'LDAP_PASSWORD', segredo: true, usadoPor: 'ALM CCM, ELK Dataprev, AppDynamics', origem: 'Sua senha de rede' },
    { nome: 'SONAR_TOKEN', segredo: true, usadoPor: 'Sonar Dataprev (e o mesmo token do SonarQube)', origem: 'qa.prevnet → My Account → Security', conexao: 'sonarqube' },
    { nome: 'ZABBIX_TOKEN', segredo: true, usadoPor: 'Zabbix', origem: 'www-zabbix → User settings → API tokens', conexao: 'zabbix' },
    { nome: 'TEAMS_WEBHOOKS', segredo: true, usadoPor: 'Teams', origem: 'Teams → canal → … → Workflows', conexao: 'teams' },
    { nome: 'JENKINS_TOKEN', segredo: true, usadoPor: 'Jenkins', origem: 'Jenkins → seu nome → Configure → API Token', conexao: 'jenkins' },
    { nome: 'UCD_TOKEN', segredo: true, usadoPor: 'UCD', origem: 'UCD → Preferences → Authentication Tokens', conexao: 'ucd' },
  ],
  migrar: {
    texto: 'Se você já usava o FAP-AGENTE antes, o agente roda isto e não pede nada. O script lê, **sem alterar**, o `mcp.json` e o `alm.properties`, copia para variáveis de usuário **só as que ainda não existem** (nunca sobrescreve), nunca mostra valores e aprova no Kiro o que gravou.',
    ps: String.raw`.\scripts\migrar-credenciais-antigas.ps1`,
    cmd: String.raw`powershell -NoProfile -ExecutionPolicy Bypass -Command "& .\scripts\migrar-credenciais-antigas.ps1"`,
    origens: [
      '`LDAP_USERNAME` / `LDAP_PASSWORD` ← usuário e senha do `elm-requisitos` no `mcp.json`; se não houver, do `alm.properties`.',
      '`SONAR_TOKEN` ← token do servidor `sonarqube` no `mcp.json`.',
      '`JENKINS_TOKEN` ← token do `jenkins` (se preenchido).',
      '`UCD_TOKEN` ← token do `ucd` (se preenchido).',
      '`ZABBIX_TOKEN` e `TEAMS_WEBHOOKS` não existiam na configuração antiga: esses você grava.',
    ],
  },
  gravar: {
    texto: 'Para um token novo, rode no **seu terminal**, na pasta do fap-agente. O script pede o valor e o que você digita não aparece na tela. É normal.',
    vars: ['SONAR_TOKEN'],
  },
  trocar: {
    texto: 'A senha de rede mudou ou o token expirou? Rode o mesmo script só para aquela variável e digite o valor novo; Enter mantém o valor atual. O `migrar-credenciais-antigas.ps1` não serve aqui porque nunca sobrescreve.',
    vars: ['LDAP_PASSWORD'],
    obs: 'Entradas antigas que guardam o valor direto no `mcp.json` ou no `alm.properties` (ex.: `elm-requisitos`, `oracle-db`): como atualizar sem expor o valor: {{a confirmar}}. Peça "minhas conexões" para ver onde cada uma está configurada.',
  },
  nuncaNoChat: [
    'O histórico do chat fica salvo e pode ser enviado ao modelo de IA. Um token ali fica exposto.',
    'O token tem o mesmo acesso que você: quem tiver o valor age em seu nome.',
    'O agente é instruído a **nunca** pedir segredo no chat. Se pedir, desconfie e não responda com o valor.',
  ],
  colei: [
    'O agente avisa que não deveria, **não repete** o valor e não usa o que foi colado.',
    '**Revogue** o token no sistema e gere outro (Sonar: My Account → Security → Revoke).',
    'Grave o novo pelo terminal.',
  ],
}

export const DIAGNOSTICO = {
  comando: { ps: String.raw`.\scripts\diagnosticar-conexoes.ps1`, cmd: String.raw`powershell -NoProfile -ExecutionPolicy Bypass -Command "& .\scripts\diagnosticar-conexoes.ps1"` },
  umaConexao: { ps: String.raw`.\scripts\diagnosticar-conexoes.ps1 -Conexao sonar-dataprev` },
  intro: 'Diga "minhas conexões" no chat: o agente roda o diagnóstico (só leitura, nunca mostra valores) e mostra a tabela. Em "testar conexões" ele também chama uma tool de teste só de leitura em cada conexão ativa. No Teams, só `listar_canais`.',
  colunas: [
    { col: 'Entrada', valores: [{ v: 'OK', s: 'A conexão existe no `mcp.json`.' }, { v: 'FALTA', s: 'Não existe: peça "quero conectar no <nome>" e o agente acrescenta (com backup e seu "ok").' }] },
    { col: 'Ativa', valores: [{ v: 'SIM', s: 'Ligada.' }, { v: 'NAO (disabled)', s: 'Desligada de propósito (ex.: UCD sem token, Oracle HML).' }] },
    { col: 'Comando', valores: [{ v: 'OK / venv dataprev OK', s: 'O Python e o script existem.' }, { v: 'FALTA', s: 'Falta instalar o pacote ou o venv dataprev: veja o tutorial da conexão.' }] },
    { col: 'Credenciais', valores: [{ v: 'OK(variavel)', s: 'A variável de usuário existe.' }, { v: 'FALTA(variavel)', s: 'Rode `migrar-credenciais-antigas.ps1`; o que continuar faltando, `configurar-credenciais.ps1 -Somente <VAR>`.' }, { v: 'configurada no mcp.json', s: 'Valor antigo gravado direto no arquivo local. Funciona; o valor nunca é mostrado.' }, { v: 'FALTA(vazio)', s: 'O campo existe, mas está vazio ou com modelo (`<…>`, `{{…}}`).' }] },
    { col: 'Aprovada no Kiro', valores: [{ v: 'SIM', s: 'Todas as variáveis estão aprovadas.' }, { v: 'FALTA: <VAR>', s: 'O agente aprova sozinho: `aprovar-variaveis-kiro.ps1 -Nomes <VAR>`. Depois reinicie o Kiro.' }, { v: 'n/a', s: 'A conexão não usa variável `${…}`.' }] },
  ],
}

export const LIA = {
  intro: 'O FAP-AGENTE também funciona na LIA, o LLM corporativo, pelo **OpenCode** ou pelo **Cline** (as duas ferramentas estão homologadas com a LIA).',
  prereq: [
    { item: 'Node.js ≥ 18', acao: 'Instale o LTS (20 ou 22) em https://nodejs.org/ e confira com `node --version`.' },
    { item: 'Certificado do proxy Dataprev', acao: 'Se `npm`/`npx` der erro de certificado: `setx NODE_EXTRA_CA_CERTS "<caminho do .pem da cadeia Dataprev>"` e reabra o terminal.' },
    { item: 'Registro npm Dataprev', acao: 'Manter `@br.gov.dataprev.padroes:registry` apontando para o Nexus no `.npmrc`.' },
    { item: 'VPN', acao: 'Ligada para os MCPs e o ALM.' },
    { item: 'Variáveis de usuário', acao: 'As mesmas do Kiro (`LDAP_USERNAME`, `LDAP_PASSWORD`, `SONAR_TOKEN`, `ZABBIX_TOKEN`, `TEAMS_WEBHOOKS`) servem para o OpenCode e o Cline.' },
  ],
  abrir: [
    { ferramenta: 'OpenCode', passos: 'Abra o terminal na raiz da pasta do fap-agente, rode `opencode` e escolha o modelo da LIA (provedor compatível com OpenAI configurado pela Dataprev). O OpenCode lê o `AGENTS.md` da raiz.' },
    { ferramenta: 'Cline (VS Code)', passos: 'Abra a pasta do fap-agente no VS Code. Na extensão Cline, escolha o provedor *OpenAI Compatible* com a URL e o modelo da LIA. O Cline lê o `AGENTS.md`.' },
  ],
  hoje: [
    { o: 'Lê `AGENTS.md` da raiz', opencode: 'sim', cline: 'sim' },
    { o: 'Lê `.agents/skills/`', opencode: 'sim', cline: 'sim' },
    { o: 'Lê `.kiro/steering/`, `.kiro/skills/` e hooks do Kiro', opencode: 'não', cline: 'não' },
    { o: 'Agentes customizados', opencode: '`.opencode/agents/`', cline: 'não tem' },
  ],
  ponte: 'O `AGENTS.md` faz a ponte: tem a identidade, a tabela "pedido → SKILL.md" e as regras de segurança. A ferramenta lê o arquivo indicado quando o pedido casa. Memória e novidades automáticas (hooks) só existem no Kiro.',
  mcps: [
    { ferramenta: 'OpenCode', arquivo: '`opencode.json` (raiz do projeto, chave `mcp`)', obs: 'O MCP herda o ambiente do serviço `opencode serve`: reinicie o serviço depois de gravar credenciais.' },
    { ferramenta: 'Cline', arquivo: '`~/.cline/data/settings/cline_mcp_settings.json` (`mcpServers`)', obs: 'Caminho absoluto do `server.py`; reinicie o VS Code.' },
  ],
  dicas: [
    'Se a resposta não começar em cerca de um minuto, cancele e reenvie.',
    'Cline não tem seletor de agentes: peça em linguagem natural ("acione o agente fap-revisor").',
    'Codex e Claude Code não funcionam com a LIA sem um proxy de API.',
  ],
}

// Roteiro do simulador "quero conectar no Sonar" (fluxo da skill fap-conectar).
export const SIMULADOR = [
  { de: 'voce', texto: 'quero conectar no Sonar' },
  { de: 'agente', texto: 'Sonar: o padrão `sonarqube` ou o complemento `sonar-dataprev`?' },
  { de: 'voce', texto: 'o sonar-dataprev' },
  { de: 'agente', texto: 'O `sonar-dataprev` mostra quality gate, métricas e hotspots do Sonar. Vai ser preciso um token do Sonar, a VPN ligada e reiniciar o Kiro no fim. Vou conferir o que você já tem.' },
  { de: 'acao', texto: '.\\scripts\\diagnosticar-conexoes.ps1 -Conexao sonar-dataprev' },
  { de: 'agente', texto: '🔌 sonar-dataprev\n✅ entrada no mcp.json (ativa)\n✅ ambiente Python (venv dataprev)\n❌ SONAR_TOKEN\n⏳ aprovar a variável no Kiro · ⏳ VPN\nFalta 1 coisa. Vamos?' },
  { de: 'voce', texto: 'vamos' },
  { de: 'acao', texto: '.\\scripts\\migrar-credenciais-antigas.ps1' },
  { de: 'agente', texto: 'Não achei o token na configuração antiga. Gere em https://qa.prevnet → sua foto → My Account → Security → Generate Tokens (tipo User Token) e copie na hora.\nDepois rode no SEU terminal:\n.\\scripts\\configurar-credenciais.ps1 -Somente SONAR_TOKEN\nO que você digitar não aparece; é normal. Não cole o token aqui.' },
  { de: 'voce', texto: 'feito' },
  { de: 'agente', texto: 'O script já aprovou a variável no Kiro. Agora feche todas as janelas do Kiro, abra de novo e diga "continua".' },
  { de: 'voce', texto: 'continua' },
  { de: 'acao', texto: 'verificar_conexao (sonar-dataprev)' },
  { de: 'agente', texto: '✅ sonar-dataprev conectado.\nVocê já pode pedir: "o quality gate do fap-backend passou?", "Lista as vulnerabilidades abertas".' },
]
