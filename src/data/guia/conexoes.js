// =====================================================================
// Guia FAP-AGENTE — tutoriais de conexão
// Fonte: fap-agente (.kiro/skills/fap-conectar, ferramentas-configurar,
// packages/*/README.md, steerings *-inteligente.md, README.md, CHANGELOG.json).
// Este arquivo NÃO é tocado pelo hook sincronizar-site-fap-agente.
// Nada de segredo, login real ou caminho com nome de usuário aqui.
// Markup aceito nos textos: `código`, **negrito**, [[termo-do-glossario|texto]],
// {{a confirmar}} / {{a definir}}.
// =====================================================================

// Comando para gravar credenciais no terminal (PowerShell) e o equivalente no cmd.
export function cmdCredencial(vars) {
  const lista = vars.join(',')
  return {
    ps: String.raw`.\scripts\configurar-credenciais.ps1 -Somente ` + lista,
    cmd: String.raw`powershell -NoProfile -ExecutionPolicy Bypass -Command "& .\scripts\configurar-credenciais.ps1 -Somente ` + lista + '"',
  }
}

// O que o script configurar-credenciais.ps1 mostra na tela (texto real do script).
export function telaCredencial(vars) {
  const linhas = [
    '============================================================',
    'FAP-AGENTE — Configurar Credenciais (variáveis do usuário)',
    '============================================================',
    'Enter mantém o valor atual. Segredos não aparecem na tela.',
  ]
  vars.forEach((v) => {
    linhas.push('')
    if (v === 'TEAMS_WEBHOOKS') {
      linhas.push('TEAMS_WEBHOOKS — canais nomeados (JSON {"canal": "url"}).')
      linhas.push('  Nome do canal (vazio para terminar): <nome do canal>')
      linhas.push("  URL do webhook do canal '<nome do canal>': (não aparece)")
      linhas.push('  Nome do canal (vazio para terminar): <Enter>')
      linhas.push('  TEAMS_WEBHOOKS atualizado (1 canal(is)).')
    } else if (v === 'LDAP_USERNAME') {
      linhas.push('LDAP_USERNAME [não definido]')
      linhas.push('  Novo valor (Enter para manter): <seu-usuario>')
      linhas.push('  LDAP_USERNAME atualizado.')
    } else {
      linhas.push(`${v} [não definido] (segredo — não será exibido)`)
      linhas.push('  Novo valor (Enter para manter): (o que você digita não aparece)')
      linhas.push(`  ${v} atualizado.`)
    }
  })
  linhas.push('')
  linhas.push('Pronto. Para o Kiro enxergar as novas variáveis:')
  linhas.push('  1. FECHE e REABRA o Kiro (o Windows só herda variáveis ao iniciar o processo).')
  linhas.push(`  2. Aprovando no Kiro automaticamente: ${vars.join(', ')}`)
  return linhas.join('\n')
}

const VENV_DATAPREV = {
  texto: 'Os MCPs `*-dataprev` usam um [[venv|ambiente Python]] próprio, criado uma vez e usado pelos cinco. Ele não mexe no Python global dos outros MCPs. O agente cria quando você diz "quero conectar no …"; se preferir fazer sozinho, rode na pasta do fap-agente:',
  ps: String.raw`py -m venv "$env:USERPROFILE\.fap-agente\venvs\dataprev"
& "$env:USERPROFILE\.fap-agente\venvs\dataprev\Scripts\python.exe" -m pip install -r packages\mcp-appd-dataprev\requirements.txt`,
  cmd: String.raw`py -m venv "%USERPROFILE%\.fap-agente\venvs\dataprev"
"%USERPROFILE%\.fap-agente\venvs\dataprev\Scripts\python.exe" -m pip install -r packages\mcp-appd-dataprev\requirements.txt`,
}

export const AUTH_TIPOS = {
  token: { rotulo: 'Token pessoal', desc: 'Você gera um token no sistema e grava no terminal.' },
  rede: { rotulo: 'Login da rede', desc: 'Usa seu usuário e senha de rede. Nada a gerar.' },
  navegador: { rotulo: 'Sessão do navegador', desc: 'Você faz login no navegador; não há senha no Kiro.' },
  banco: { rotulo: 'Credencial do banco', desc: 'Usuário e senha do banco, do arquivo de configuração do fap-backend.' },
  sem: { rotulo: 'Sem credencial', desc: 'A entrada não pede variável nem token.' },
}

export const GRUPOS_CONEXAO = [
  { id: 'dados', rotulo: 'Dados' },
  { id: 'alm', rotulo: 'ALM' },
  { id: 'qualidade', rotulo: 'Qualidade' },
  { id: 'logs', rotulo: 'Logs' },
  { id: 'monitoramento', rotulo: 'Monitoramento' },
  { id: 'comunicacao', rotulo: 'Comunicação' },
  { id: 'cicd', rotulo: 'Build e deploy' },
  { id: 'docs', rotulo: 'Documentação e portais' },
  { id: 'gestao', rotulo: 'Gestão' },
]

// Erros que valem para qualquer conexão (tabela da skill fap-conectar).
export const ERROS_COMUNS = [
  { sintoma: '401 / não autenticado', causa: 'Senha ou token errado ou expirado. Senha de rede trocada.', solucao: 'Gere outro token (ou use a senha nova) e grave de novo com `configurar-credenciais.ps1 -Somente <VAR>`. Feche e abra o Kiro.' },
  { sintoma: 'Timeout / host não resolvido', causa: '[[vpn|VPN]] desligada.', solucao: 'Ligue a VPN Prevnet e tente de novo.' },
  { sintoma: '"não configurado" / as tools não aparecem', causa: 'Variável não aprovada no Kiro ou Kiro não reiniciado depois de gravar.', solucao: 'Rode `.\\scripts\\aprovar-variaveis-kiro.ps1 -Nomes <VAR>` e feche todas as janelas do Kiro.' },
  { sintoma: 'Erro de SSL / handshake / certificado', causa: 'Os MCPs `-dataprev` já tratam o TLS antigo dos servidores internos.', solucao: 'Se persistir, confira a VPN. No pip, não desligue a verificação de certificado: mostre a mensagem a quem cuida do proxy.' },
  { sintoma: '403 / sem permissão', causa: 'Seu usuário não tem acesso ao sistema ou ao projeto.', solucao: 'Peça acesso ao responsável pelo sistema e deixe a conexão desligada (`"disabled": true`) até lá.' },
]

export const CONEXOES = [
  // ------------------------------------------------------------------
  {
    id: 'oracle',
    nome: 'Oracle (DEV e HML)',
    curto: 'Oracle',
    mcps: [
      { id: 'oracle-db', rotulo: 'Oracle DEV (oracle-db)' },
      { id: 'oracle-db-hml', rotulo: 'Oracle HML (oracle-db-hml)' },
    ],
    grupo: 'dados',
    icone: 'Database',
    cor: '#C74634',
    auth: 'banco',
    perfis: ['be', 'fs', 'esp', 'qa', 'tl'],
    oQueE: 'Consulta tabelas, colunas e dados do banco Oracle do FAP direto pelo chat. A conexão de DEV vem ligada; a de HML existe, mas fica desligada por padrão.',
    paraQuem: 'Dev Backend, Fullstack, Especificador, QA e Tech Lead.',
    exemplos: ['listar tabelas', 'descrever tabela TB_EMPRESA', 'consultar SELECT * FROM FAP.TB_EMPRESA WHERE ROWNUM < 10', 'conte as empresas em HML'],
    antes: [
      '[[vpn|VPN]] Prevnet ligada.',
      'Python instalado (o agente usa o `uvx`, que vem do pacote `uv`).',
      'Acesso ao repositório `fap-backend`: o usuário e a senha do banco estão em `fap-backend/external-config-templates/fap/application.properties`.',
    ],
    instalar: {
      texto: 'O MCP do Oracle roda com `uvx`. Se o `uvx` não existir na sua máquina, instale o `uv`:',
      ps: 'py -m pip install uv',
    },
    credencial: {
      tipo: 'banco',
      titulo: 'Passo 1 — Encontrar a credencial do banco',
      intro: 'O Oracle não usa token nem login da rede. Ele usa o usuário e a senha **do banco**, juntos numa [[connection-string|connection string]].',
      passos: [
        { t: 'Abra `fap-backend/external-config-templates/fap/application.properties`.' },
        { t: 'Procure `spring.datasource.url` e `spring.datasource.username`.', ver: 'Duas linhas com o endereço do banco e o usuário.' },
        { t: 'O formato que o MCP espera é `USUARIO/SENHA@HOST:PORTA/SERVICE`.' },
        { t: 'Para HML, use a credencial de homologação (mesmo formato).' },
      ],
    },
    variaveis: ['ORACLE_CONNECTION_STRING'],
    terminal: {
      aConfirmar: 'O `configurar-credenciais.ps1` **não** tem a variável `ORACLE_CONNECTION_STRING`. Hoje ela fica gravada direto no `.kiro/settings/mcp.json` local (fora do git). Diga "quero conectar no Oracle" e o agente mostra a entrada; preencha o valor **no arquivo**, nunca no chat. Caminho por variável de ambiente: {{a confirmar}}.',
    },
    frase: 'quero conectar no Oracle',
    teste: { frase: 'testar conexão do Oracle', tool: 'list_tables', esperado: 'A lista de tabelas do schema FAP.' },
    erros: [
      { sintoma: 'Oracle não conecta', causa: 'VPN desligada ou connection string errada.', solucao: 'Ligue a VPN e confira os dados no `application.properties`.' },
      { sintoma: '`DPI-1047`', causa: 'Falta o Oracle Instant Client.', solucao: 'Instale o Oracle Instant Client.' },
      { sintoma: '`uvx` não encontrado', causa: 'Pacote `uv` não instalado.', solucao: '`py -m pip install uv` e confira com `where uvx`.' },
    ],
    cuidados: [
      'A IA **nunca** executa DDL (criar, alterar ou apagar tabela). DDL vai como especificação para a Administração de Dados (Norma em `docs/normas/modelagem-dados-dataprev.md`).',
      'A connection string contém senha: não cole no chat, não coloque em print.',
      'O `oracle-db-hml` fica desligado (`"disabled": true`) até alguém ligar de propósito.',
    ],
    confirmado: [],
    aConfirmar: ['Como gravar `ORACLE_CONNECTION_STRING` como variável de usuário (o script não tem essa variável).'],
    capturas: [],
    fontes: ['.kiro/skills/fap-conectar/SKILL.md', '.kiro/steering/onboarding-wizard.md (Etapa 4)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'alm-elm',
    nome: 'ALM ELM — requisitos',
    curto: 'ALM ELM',
    mcps: [{ id: 'elm-requisitos', rotulo: 'ALM ELM (elm-requisitos)' }],
    grupo: 'alm',
    icone: 'FileText',
    cor: '#0F62FE',
    auth: 'rede',
    perfis: ['be', 'fe', 'fs', 'esp', 'qa', 'tl'],
    oQueE: 'Lê os requisitos do FAP (HF, EL, REG) no ALM RM, a parte de requisitos do IBM ELM.',
    paraQuem: 'Todos os perfis, principalmente Especificador.',
    exemplos: ['listar requisitos', 'buscar requisito "contestação"', 'exportar requisito 12345', 'requisitos por tipo "Caso de Uso"'],
    antes: [
      '[[vpn|VPN]] Prevnet ligada.',
      'Acesso ao ALM em `https://alm.dataprev.gov.br` com seu usuário de rede.',
      'Pacote instalado (o wizard "olá fap-agente" já instala).',
    ],
    instalar: {
      texto: 'Se o pacote ainda não estiver instalado, na pasta do fap-agente:',
      ps: String.raw`cd packages\mcp-elm-requisitos
py -m pip install .
py -m pip show mcp-elm-requisitos`,
    },
    credencial: {
      tipo: 'rede',
      titulo: 'Passo 1 — Nada a gerar',
      intro: 'O ALM usa **seu usuário e sua senha de rede**. Você não precisa gerar token.',
      passos: [
        { t: 'Servidor: `https://alm.dataprev.gov.br/rm` (com `/rm` no final).' },
        { t: 'Área de projeto (PA): **FAP FATOR DE ACIDENTE DE TRABALHO**.' },
      ],
    },
    variaveis: ['ELM_USER', 'ELM_PASSWORD'],
    terminal: {
      aConfirmar: 'Hoje a entrada `elm-requisitos` guarda usuário e senha direto no `mcp.json` local (o wizard "olá fap-agente" grava). O `migrar-credenciais-antigas.ps1` copia esses valores para `LDAP_USERNAME`/`LDAP_PASSWORD`, usados pelo ALM CCM e pelos MCPs Dataprev. Se a entrada `elm-requisitos` passa a ler `${LDAP_USERNAME}`: {{a confirmar}}.',
    },
    frase: 'quero conectar no ALM',
    teste: { frase: 'listar coleções do ALM', tool: 'list_collections', esperado: 'Uma linha "Project Area: FAP FATOR DE ACIDENTE DE TRABALHO" e a lista de coleções.' },
    erros: [
      { sintoma: 'ALM 404', causa: 'URL sem `/rm`.', solucao: 'Use `https://alm.dataprev.gov.br/rm`.' },
      { sintoma: 'ALM não conecta', causa: 'VPN, senha errada ou URL incompleta.', solucao: 'Ligue a VPN, confira a senha e se a URL termina em `/rm`. Teste o login no navegador em `https://alm.dataprev.gov.br/rm`.' },
      { sintoma: '"No matching distribution found" ao instalar', causa: 'O pip não achou o pacote.', solucao: 'Instale da pasta local: `cd packages\\mcp-elm-requisitos` e `py -m pip install .`.' },
    ],
    cuidados: ['Ler requisitos é livre. **Publicar** no ALM (skill `alm-publicar-rm`) cria um artefato de verdade: o agente mostra e só publica depois do seu "sim".'],
    confirmado: [
      { fonte: 'MCP elm-requisitos · list_collections', dado: 'Project Area "FAP FATOR DE ACIDENTE DE TRABALHO" com 51 coleções (ex.: "FAP Certifica", "Cálculo do FAP 2026, Vigência 2027").' },
    ],
    aConfirmar: ['Se a entrada `elm-requisitos` pode ler `${LDAP_USERNAME}`/`${LDAP_PASSWORD}` em vez do valor literal.'],
    capturas: [],
    fontes: ['.kiro/skills/fap-conectar/SKILL.md', '.kiro/steering/onboarding-wizard.md (Etapa 5)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'alm-ccm',
    nome: 'ALM CCM — work items (scripts)',
    curto: 'ALM CCM',
    mcps: [{ id: 'alm-ccm', rotulo: 'ALM CCM (scripts alm/)' }],
    grupo: 'alm',
    icone: 'Ticket',
    cor: '#0043CE',
    auth: 'rede',
    perfis: ['be', 'fe', 'fs', 'esp', 'qa', 'tl'],
    oQueE: 'Lê IBs (work items), lista a sprint, consulta horas e publica work items no IBM EWM. Não é um MCP: são scripts Python da pasta `alm/` do fap-agente.',
    paraQuem: 'Todos os perfis.',
    exemplos: ['ler IB 646988', 'O que tem na minha sprint?', 'Detalha o IB-XX', 'Vamos trabalhar no IB-XX'],
    antes: [
      '[[vpn|VPN]] Prevnet ligada.',
      'Python instalado.',
      'Arquivo `alm/pa_fap.json` presente no fap-agente (já vem no repositório).',
    ],
    credencial: {
      tipo: 'rede',
      titulo: 'Passo 1 — Nada a gerar',
      intro: 'Os scripts usam **seu usuário e sua senha de rede**, lidos de `LDAP_USERNAME`/`LDAP_PASSWORD` ou do arquivo antigo `%APPDATA%\\mcp-elm-requisitos\\alm.properties`.',
      passos: [{ t: 'Se você já configurou o ALM antes, o agente reaproveita: `migrar-credenciais-antigas.ps1` copia do `alm.properties`.' }],
    },
    variaveis: ['LDAP_USERNAME', 'LDAP_PASSWORD'],
    terminal: { vars: ['LDAP_USERNAME', 'LDAP_PASSWORD'] },
    frase: 'quero conectar no ALM CCM',
    teste: {
      frase: 'ler IB 646988',
      tool: 'py alm/publicar_ccm.py --verificar-credenciais',
      esperado: 'O resumo do IB (título, descrição, status).',
      comandos: {
        ps: String.raw`py alm\publicar_ccm.py --verificar-credenciais
$env:PYTHONIOENCODING = 'utf-8'; py alm\ler_ccm.py 646988
py alm\listar_sprint_ccm.py --listar-sprints`,
        cmd: String.raw`py alm\publicar_ccm.py --verificar-credenciais
set PYTHONIOENCODING=utf-8 && py alm\ler_ccm.py 646988
py alm\listar_sprint_ccm.py --listar-sprints`,
      },
    },
    erros: [
      { sintoma: 'Caracteres estranhos na saída do `ler_ccm.py`', causa: 'Codificação do terminal.', solucao: 'Defina `PYTHONIOENCODING=utf-8` antes de rodar (veja as abas do comando).' },
      { sintoma: '"FALTA pa_fap.json" no diagnóstico', causa: 'O arquivo de configuração da área de projeto não está em `alm/`.', solucao: 'Atualize o fap-agente (`git pull`) ou peça o arquivo a quem mantém o kit.' },
    ],
    cuidados: ['`publicar_ccm.py` e `alm-publicar-planejamento` **criam ou alteram** work items. O agente mostra o que vai fazer e espera o "sim". O `alm-publicar-planejamento` tem modo de simulação (dry-run).'],
    confirmado: [
      { fonte: 'alm/listar_sprint_ccm.py --listar-sprints', dado: 'Sprints no formato "Sprint NN - Cálculo FAP Ano Base 2025" (Sprint 01 a 14).' },
    ],
    aConfirmar: ['Qual é a sprint atual (o script lista as sprints, mas não marca a atual).'],
    capturas: [],
    fontes: ['.kiro/skills/fap-conectar/SKILL.md', 'alm/README.md', 'docs/COMO-USAR.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'sonarqube',
    nome: 'SonarQube (padrão)',
    curto: 'SonarQube',
    mcps: [{ id: 'sonarqube', rotulo: 'SonarQube (sonarqube)' }],
    grupo: 'qualidade',
    icone: 'ShieldCheck',
    cor: '#4E9BCD',
    auth: 'token',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Mostra e ajuda a corrigir os problemas de qualidade (issues) do código no SonarQube da Dataprev. É o MCP padrão de qualidade.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['triagem sonar', 'issues críticos', 'corrigir issue <chave>', 'corrigir todos os imports', 'métricas sonar'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Conta no SonarQube `https://qa.prevnet` com permissão de ver (Browse) os projetos do FAP.'],
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Gerar seu token no SonarQube',
      intro: 'O [[token|token]] tem o mesmo acesso que você. Ele aparece **uma única vez**.',
      passos: [
        { t: 'Ligue a VPN e abra `https://qa.prevnet`.' },
        { t: 'Clique na sua foto (canto superior direito) → **My Account** → aba **Security**.', ver: 'Um formulário "Generate Tokens" no topo da página.' },
        { t: 'Em **Name**, escreva um nome livre, por exemplo `kiro-fap-agente`.' },
        { t: 'Em **Type**, escolha **User Token**.' },
        { t: 'Em **Expires**, escolha a validade que a tela permitir.' },
        { t: 'Clique **Generate** e **copie na hora**. Quando o aviso fechar, o valor não aparece de novo.' },
      ],
      fonte: { rotulo: 'SonarQube Server — Managing your tokens (documentação oficial)', url: 'https://docs.sonarsource.com/sonarqube-server/latest/user-guide/managing-tokens/' },
      captura: 'SonarQube: My Account → Security (formulário Generate Tokens)',
    },
    variaveis: ['SONARQUBE_TOKEN', 'SONAR_TOKEN'],
    terminal: { vars: ['SONAR_TOKEN'], nota: 'A entrada antiga `sonarqube` guarda o token direto no `mcp.json` (`SONARQUBE_TOKEN`). O `SONAR_TOKEN` gravado pelo script é o que o `sonar-dataprev` usa; o mesmo token serve para os dois.' },
    frase: 'quero conectar no Sonar',
    teste: { frase: 'testar conexão do Sonar', tool: 'ping', esperado: 'Resposta de que o servidor está acessível.' },
    erros: [
      { sintoma: '401', causa: 'Token expirado ou errado.', solucao: 'Gere outro token (Passo 1) e grave de novo.' },
      { sintoma: '403 no projeto', causa: 'Seu usuário não tem permissão **Browse** no projeto.', solucao: 'Peça a permissão a quem administra o Sonar.' },
      { sintoma: 'SonarQube falha', causa: 'VPN ou token.', solucao: 'Ligue a VPN e gere um token novo em `qa.prevnet`.' },
    ],
    cuidados: ['Corrigir issue altera código: a skill `sonar-corrigir-issue` faz análise de impacto antes e mostra o que vai mudar.'],
    confirmado: [],
    aConfirmar: ['Versão do SonarQube em `qa.prevnet` (o MCP respondeu 401 nesta máquina).', 'Quality gate em uso no projeto do FAP.'],
    capturas: ['SonarQube: My Account → Security (formulário Generate Tokens)'],
    fontes: ['.kiro/skills/fap-conectar/SKILL.md', '.kiro/skills/ferramentas-configurar/SKILL.md', 'README.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'sonar-dataprev',
    nome: 'Sonar Dataprev (complemento)',
    curto: 'Sonar DTP',
    mcps: [{ id: 'sonar-dataprev', rotulo: 'Sonar Dataprev (sonar-dataprev)' }],
    grupo: 'qualidade',
    icone: 'Gauge',
    cor: '#2E7DAF',
    auth: 'token',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Complemento do `sonarqube`: resumo do quality gate, métricas do painel e hotspots de segurança já formatados. Somente leitura.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['o quality gate do fap-backend passou?', 'Lista as vulnerabilidades abertas', 'métricas do fap-frontend', 'hotspots de segurança do fap-backend'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'O mesmo token do SonarQube (se já gerou, não precisa gerar outro).'],
    instalar: VENV_DATAPREV,
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Usar o token do SonarQube',
      intro: 'É o **mesmo** token do SonarQube. Se ainda não tem, gere em `https://qa.prevnet` → sua foto → **My Account → Security → Generate Tokens** (tipo **User Token**) e copie na hora.',
      passos: [
        { t: 'Projeto padrão: `br.gov.dataprev.fap:fap-backend`. Outros: `br.gov.dataprev.fap:fap-frontend`, `br.gov.dataprev.fap:fap-gateway`.' },
      ],
      fonte: { rotulo: 'SonarQube Server — Managing your tokens (documentação oficial)', url: 'https://docs.sonarsource.com/sonarqube-server/latest/user-guide/managing-tokens/' },
    },
    variaveis: ['SONAR_TOKEN'],
    terminal: { vars: ['SONAR_TOKEN'] },
    frase: 'quero conectar no Sonar Dataprev',
    teste: { frase: 'testar conexão do sonar-dataprev', tool: 'verificar_conexao', esperado: '"✅ sonar-dataprev conectado".' },
    erros: [
      { sintoma: '`SONAR_TOKEN nao configurado`', causa: 'Variável ausente ou não aprovada.', solucao: 'Grave com o script e reinicie o Kiro.' },
      { sintoma: '401', causa: 'Token expirado.', solucao: 'Gere outro token.' },
      { sintoma: 'Projeto não encontrado', causa: 'Chave do projeto diferente.', solucao: 'Peça "buscar projetos fap no Sonar" (`buscar_projetos`) para ver a chave exata.' },
      { sintoma: '`ModuleNotFoundError: fastmcp`', causa: 'A entrada aponta para outro Python.', solucao: 'Use o `python.exe` de `%USERPROFILE%\\.fap-agente\\venvs\\dataprev` e reinstale as dependências.' },
    ],
    cuidados: ['Somente leitura: nada é alterado no Sonar.'],
    confirmado: [],
    aConfirmar: ['Chave real do projeto e quality gate (o MCP respondeu 401 nesta máquina). Valores acima vêm de `docs/ferramentas.md`.'],
    capturas: [],
    fontes: ['packages/mcp-sonar-dataprev/README.md', 'docs/ferramentas.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'elasticsearch',
    nome: 'Elasticsearch (logs, padrão)',
    curto: 'Elastic',
    mcps: [{ id: 'elasticsearch', rotulo: 'Elasticsearch (elasticsearch)' }],
    grupo: 'logs',
    icone: 'Search',
    cor: '#00BFB3',
    auth: 'sem',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Busca nos logs do FAP no Elasticsearch/Kibana da Prevnet. É o MCP padrão de logs.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['buscar logs de erro do fap-backend', 'listar índices do Elasticsearch', 'quantos erros 500 ocorreram hoje?', 'consultar logs de ontem'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Acesso ao Kibana `https://logs.elk.prevnet/s/desenvolvimento`.'],
    credencial: {
      tipo: 'sem',
      titulo: 'Passo 1 — Nada a gerar',
      intro: 'A entrada `elasticsearch` não pede variável nem token: só a URL e o space.',
      passos: [
        { t: 'Data view padrão do FAP: `logs-app-mps-log4j-desenvolvimento`.' },
        { t: 'Filtro padrão para isolar o FAP: `fap`.' },
      ],
    },
    variaveis: [],
    terminal: { semCredencial: true },
    frase: 'quero conectar no Elasticsearch',
    teste: { frase: 'status do Elasticsearch', tool: 'es_status', esperado: 'Confirmação de conexão com o Kibana.' },
    erros: [
      { sintoma: '`SSLV3_ALERT_HANDSHAKE_FAILURE`', causa: 'O Kibana da Dataprev usa TLS antigo.', solucao: 'Use o complemento `elk-dataprev`, que tem adaptador de TLS legado. Ou consulte direto no Kibana Discover.' },
      { sintoma: '`/_mcp/sse` retorna 404', causa: 'O endpoint MCP não está habilitado no servidor.', solucao: 'Consulte no navegador: `https://logs.elk.prevnet/s/desenvolvimento/app/discover`.' },
      { sintoma: 'Muitos resultados', causa: 'Consulta sem filtro.', solucao: 'Peça com filtro `fap` e com período (ex.: "últimos 15 minutos").' },
    ],
    cuidados: ['Somente leitura. Se aparecer CPF ou outro dado pessoal no log, o agente mascara com `***`.'],
    confirmado: [],
    aConfirmar: ['Nesta máquina o `es_status` falhou com handshake SSL. No CHANGELOG 1.6.0 este MCP aparece "em análise para implantação".', 'Como o pacote autentica (o README do `elk-dataprev` fala em "sessão própria do pacote").'],
    capturas: [],
    fontes: ['.kiro/steering/elasticsearch-inteligente.md', 'packages/mcp-elk-dataprev/README.md', 'CHANGELOG.json (1.6.0)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'elk-dataprev',
    nome: 'ELK Dataprev (complemento de logs)',
    curto: 'ELK DTP',
    mcps: [{ id: 'elk-dataprev', rotulo: 'ELK Dataprev (elk-dataprev)' }],
    grupo: 'logs',
    icone: 'Layers',
    cor: '#F04E98',
    auth: 'rede',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Complemento do `elasticsearch`: logs por job do Scheduler, filtro pelo campo `dtp.sistema` e suporte ao TLS antigo do Kibana. Somente leitura.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['logs do job X nas últimas 24h', 'Mostra os últimos erros do sistema', 'Busca no log por X'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Seu usuário de rede com acesso de leitura no space `desenvolvimento` do Kibana.'],
    instalar: VENV_DATAPREV,
    credencial: {
      tipo: 'rede',
      titulo: 'Passo 1 — Nada a gerar',
      intro: 'Usa **seu usuário e sua senha de rede** (`LDAP_USERNAME`/`LDAP_PASSWORD`). Você não gera token.',
      passos: [
        { t: 'Endereço: `https://logs.elk.prevnet`, space `desenvolvimento`, índice padrão `logs-app-mps-log4j-desenvolvimento`.' },
        { t: 'O campo de sistema é `dtp.sistema`; o valor do FAP (`ELK_SISTEMA`) ainda está {{a definir}}.' },
      ],
    },
    variaveis: ['LDAP_USERNAME', 'LDAP_PASSWORD'],
    terminal: { vars: ['LDAP_USERNAME', 'LDAP_PASSWORD'] },
    frase: 'quero conectar no ELK',
    teste: { frase: 'testar conexão do elk-dataprev', tool: 'verificar_conexao', esperado: '"✅ elk-dataprev conectado".' },
    erros: [
      { sintoma: '`ELK_USERNAME e ELK_PASSWORD nao configurados`', causa: 'Variáveis ausentes ou não aprovadas.', solucao: 'Grave `LDAP_USERNAME,LDAP_PASSWORD` e reinicie o Kiro.' },
      { sintoma: 'Autentica, mas mostra 0 índices', causa: 'Sem papel de leitura no space.', solucao: 'Peça acesso ao administrador do ELK e desligue o servidor até lá.' },
      { sintoma: 'Nenhum log do FAP', causa: '`ELK_SISTEMA` vazio busca tudo do índice.', solucao: 'Preencher `ELK_SISTEMA` com o valor de `dtp.sistema` do FAP ({{a definir}}).' },
    ],
    cuidados: ['Somente leitura. Dados pessoais nos logs são mascarados.'],
    confirmado: [],
    aConfirmar: ['Valor de `ELK_SISTEMA` (o MCP respondeu 401 nesta máquina; não deu para listar os índices).'],
    capturas: [],
    fontes: ['packages/mcp-elk-dataprev/README.md', 'docs/ferramentas.md', '.kiro/steering/elk-dataprev-inteligente.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'appdynamics',
    nome: 'AppDynamics',
    curto: 'AppD',
    mcps: [{ id: 'appdynamics-dataprev', rotulo: 'AppDynamics (appdynamics-dataprev)' }],
    grupo: 'monitoramento',
    icone: 'Activity',
    cor: '#1D9A6C',
    auth: 'rede',
    perfis: ['be', 'fs', 'qa', 'tl'],
    oQueE: 'Saúde e desempenho das aplicações do FAP: alertas de [[health-rule|health rule]], eventos, métricas, nós e bancos monitorados. Somente leitura.',
    paraQuem: 'Dev Backend, Fullstack, QA e Tech Lead.',
    exemplos: ['tem alerta no AppDynamics?', 'o fap-backend está lento?', 'erros no servidor nas últimas 6h', 'Tem alguma health rule violada?'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Conta no controller `https://controller.appd-rj.prevnet` (conta `customer1`) com perfil de leitura.'],
    instalar: VENV_DATAPREV,
    credencial: {
      tipo: 'rede',
      titulo: 'Passo 1 — Nada a gerar',
      intro: 'Usa **seu usuário e sua senha de rede** (`LDAP_USERNAME`/`LDAP_PASSWORD`).',
      passos: [
        { t: 'Se der 401 com a senha certa, seu login do AppDynamics é diferente do de rede. Nesse caso a entrada usa variáveis próprias `APPD_USERNAME`/`APPD_PASSWORD` (ver `packages/mcp-appd-dataprev/README.md`).' },
      ],
    },
    variaveis: ['LDAP_USERNAME', 'LDAP_PASSWORD'],
    terminal: { vars: ['LDAP_USERNAME', 'LDAP_PASSWORD'] },
    frase: 'quero conectar no AppDynamics',
    teste: { frase: 'verificar conexão do AppDynamics', tool: 'verificar_conexao, listar_aplicacoes', esperado: 'Login aceito e a contagem de aplicações visíveis.' },
    erros: [
      { sintoma: '`APPD_USERNAME e APPD_PASSWORD nao configurados`', causa: 'Variáveis não definidas, Kiro não reiniciado ou não aprovadas.', solucao: 'Grave `LDAP_USERNAME,LDAP_PASSWORD`, aprove e reinicie.' },
      { sintoma: '`Nao autenticado (401)` com a senha certa', causa: 'Login do AppD diferente do de rede, ou você não tem conta no AppD.', solucao: 'Peça a conta; use `APPD_USERNAME`/`APPD_PASSWORD` próprias.' },
      { sintoma: '`Sem permissao (403)`', causa: 'Usuário sem perfil de leitura no controller.', solucao: 'Peça o perfil de leitura.' },
      { sintoma: '`Falha de conexao` / `Falha TLS`', causa: 'VPN desconectada.', solucao: 'Ligue a VPN.' },
    ],
    cuidados: ['A tool `db_requisicao` faz qualquer GET no controller: é só leitura, mas tem alcance amplo e nunca fica em aprovação automática.'],
    confirmado: [],
    aConfirmar: ['Nome real da aplicação do FAP no controller, para preencher `APPD_APP_PADRAO` (o MCP respondeu 401 nesta máquina).'],
    capturas: [],
    fontes: ['packages/mcp-appd-dataprev/README.md', 'docs/ferramentas.md', 'CHANGELOG.json (1.7.0)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'zabbix',
    nome: 'Zabbix',
    curto: 'Zabbix',
    mcps: [{ id: 'zabbix-dataprev', rotulo: 'Zabbix (zabbix-dataprev)' }],
    grupo: 'monitoramento',
    icone: 'Server',
    cor: '#D40000',
    auth: 'token',
    perfis: ['be', 'fs', 'tl'],
    oQueE: 'Infraestrutura: problemas ativos, triggers, últimos valores e histórico de CPU, memória e disco dos servidores. Somente leitura.',
    paraQuem: 'Dev Backend, Fullstack e Tech Lead.',
    exemplos: ['tem problema de infraestrutura?', 'como está o disco do host X?', 'Quais problemas abertos no Zabbix?', 'triggers do host X'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Conta no Zabbix `https://www-zabbix` com a permissão **Manage API tokens** no seu papel de usuário.'],
    instalar: VENV_DATAPREV,
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Gerar seu API token no Zabbix 7.0',
      intro: 'O Zabbix da Dataprev está na versão **7.0.6**. O token herda as permissões do seu usuário e aparece **uma única vez**.',
      passos: [
        { t: 'Ligue a VPN e abra `https://www-zabbix`.' },
        { t: 'Clique no **ícone de usuário**, perto do fim do menu lateral, e entre em **User settings**.', ver: 'As páginas "Profile" e "API tokens".' },
        { t: 'Abra **API tokens** → **Create API token**.' },
        { t: 'Dê um nome (ex.: `kiro-fap-agente`) e confira na tela os demais campos, como a validade.' },
        { t: 'Confirme e **copie o Auth token na hora**. Depois ele não aparece de novo; se perder, gere outro.' },
      ],
      fonte: { rotulo: 'Zabbix 7.0 — User settings / API tokens (documentação oficial)', url: 'https://www.zabbix.com/documentation/7.0/en/manual/web_interface/user_profile' },
      captura: 'Zabbix 7.0: User settings → API tokens → Create API token',
    },
    variaveis: ['ZABBIX_TOKEN'],
    terminal: { vars: ['ZABBIX_TOKEN'] },
    frase: 'quero conectar no Zabbix',
    teste: { frase: 'testar conexão do Zabbix', tool: 'verificar_conexao', esperado: 'A versão da API (7.0.6) e o token válido.' },
    erros: [
      { sintoma: '"Session terminated, re-login, please."', causa: 'Token inválido, expirado ou desativado.', solucao: 'Gere outro token (Passo 1) e grave de novo.' },
      { sintoma: '"Endpoint respondeu …, mas o ZABBIX_TOKEN nao esta configurado"', causa: 'Variável ausente, Kiro não reiniciado ou não aprovada.', solucao: 'Grave, aprove e reinicie.' },
      { sintoma: 'Não aparece "API tokens" em User settings', causa: 'Seu papel não tem **Manage API tokens**.', solucao: 'Peça a permissão a quem administra o Zabbix.' },
      { sintoma: 'Falha de conexão / TLS', causa: 'VPN desconectada.', solucao: 'Ligue a VPN.' },
    ],
    cuidados: ['Somente leitura. O agente informa a janela de tempo e a severidade mínima usadas.'],
    confirmado: [
      { fonte: 'MCP zabbix-dataprev · verificar_conexao', dado: 'Zabbix 7.0.6, endpoint `https://www-zabbix/api_jsonrpc.php`.' },
    ],
    aConfirmar: ['Grupos de host do FAP (o token desta máquina foi recusado, então não deu para listar).'],
    capturas: ['Zabbix 7.0: User settings → API tokens → Create API token'],
    fontes: ['packages/mcp-zabbix-dataprev/README.md', '.kiro/steering/zabbix-inteligente.md', '.kiro/skills/ferramentas-configurar/SKILL.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'teams',
    nome: 'Microsoft Teams',
    curto: 'Teams',
    mcps: [{ id: 'teams-dataprev', rotulo: 'Teams (teams-dataprev)' }],
    grupo: 'comunicacao',
    icone: 'MessageSquare',
    cor: '#6264A7',
    auth: 'token',
    perfis: ['be', 'fe', 'fs', 'esp', 'qa', 'tl'],
    oQueE: 'Avisa a equipe num canal do Teams. É o único MCP Dataprev que **escreve**: todo envio é mostrado antes e só sai depois do seu "sim".',
    paraQuem: 'Todos os perfis.',
    exemplos: ['avisa o time no Teams', 'listar canais do Teams', 'Avisa no Teams que subiu em HML'],
    antes: ['Teams com acesso ao canal ou chat que vai receber as mensagens.'],
    instalar: VENV_DATAPREV,
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Criar o webhook do canal',
      intro: 'Um [[webhook|webhook]] é um endereço secreto que permite postar num canal. Você mesmo cria no Teams, um por canal, pelo **Workflows** (Power Automate). A URL tem um parâmetro `sig` que a torna um **segredo**.',
      passos: [
        { t: 'No Teams, no canal ou chat: **… → Workflows**.' },
        { t: 'Escolha o template **"Post to a channel when a webhook request is received"** ("Postar em um canal quando uma solicitação de webhook for recebida").' },
        { t: 'Escolha o destino **na lista**: um canal, um chat com outras pessoas ou "Chat com o Flow bot". **Não** use o seu chat pessoal.' },
        { t: 'Conclua e **copie a URL**.' },
        { t: 'Repita para cada canal que quiser usar. O canal chamado `padrao` é usado quando ninguém diz o canal.' },
      ],
      captura: 'Teams: canal → … → Workflows → template "Post to a channel when a webhook request is received"',
    },
    variaveis: ['TEAMS_WEBHOOKS'],
    terminal: { vars: ['TEAMS_WEBHOOKS'], nota: 'O script pergunta o **nome** de cada canal e a **URL** (que não aparece na tela). Deixe o nome vazio para terminar.' },
    frase: 'quero conectar no Teams',
    teste: { frase: 'listar canais do Teams', tool: 'listar_canais', esperado: 'Os nomes dos canais configurados (nunca as URLs). Não envia nada.' },
    erros: [
      { sintoma: '"Nenhum canal configurado"', causa: '`TEAMS_WEBHOOKS` ausente, Kiro não reiniciado ou variável não aprovada.', solucao: 'Grave com o script, aprove e reinicie.' },
      { sintoma: '"TEAMS_WEBHOOKS invalido (JSON)"', causa: 'O valor não é um objeto JSON.', solucao: 'Rode o script de novo.' },
      { sintoma: "\"Property 'type' must be 'AdaptiveCard'\"", causa: 'Fluxo criado com outro template.', solucao: 'Recrie o fluxo com o template "Post to a channel when a webhook request is received".' },
      { sintoma: 'Envio volta 202, mas o cartão não chega ("not a ChatThread")', causa: 'O destino do fluxo é o seu chat pessoal.', solucao: 'Edite o fluxo e troque o destino. A URL não muda.' },
    ],
    cuidados: [
      '**Envia mensagem de verdade.** O agente mostra canal, título e texto e pergunta "Envio? (sim/não)".',
      'O teste `verificar_conexao` do Teams **também envia** um cartão. Para testar sem enviar, use "listar canais do Teams".',
      'A URL do webhook é segredo: não cole no chat nem em print.',
      'Quando o agente oferece avisar (revisão reprovada, IB concluído, incidente, bugs): regras N-01 a N-04 em `docs/notificacoes.md`.',
    ],
    confirmado: [
      { fonte: 'MCP teams-dataprev · listar_canais', dado: 'Respondeu "Nenhum canal configurado" nesta máquina. Nada foi enviado.' },
    ],
    aConfirmar: ['Quais canais a equipe usa (em `docs/notificacoes.md` os canais estão {{a definir}}).', 'Se é preciso alguma permissão no canal para criar o fluxo no Workflows.'],
    capturas: ['Teams: canal → … → Workflows → template "Post to a channel when a webhook request is received"'],
    fontes: ['packages/mcp-teams-dataprev/README.md', '.kiro/steering/teams-inteligente.md', 'docs/notificacoes.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'jenkins',
    nome: 'Jenkins',
    curto: 'Jenkins',
    mcps: [{ id: 'jenkins', rotulo: 'Jenkins (jenkins)' }],
    grupo: 'cicd',
    icone: 'Wrench',
    cor: '#D33833',
    auth: 'token',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Consulta builds, logs, testes e estágios dos pipelines do FAP no Jenkins, e dispara builds com confirmação.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['status do build do fap-backend', 'log do último build do fap-backend', 'resultado dos testes do fap-backend', 'listar jobs do Jenkins', 'build falhou, o que aconteceu?'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Conta no Jenkins `https://www-ci.prevnet` com acesso à pasta `MPS/FAP`.'],
    instalar: { texto: 'Na pasta do fap-agente:', ps: String.raw`cd packages\mcp-jenkins
py -m pip install .` },
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Gerar seu API Token no Jenkins',
      intro: 'O token aparece **uma única vez**.',
      passos: [
        { t: 'Ligue a VPN e abra `https://www-ci.prevnet`.' },
        { t: 'Clique no **seu nome** (canto superior direito) → **Configure**.', ver: 'Uma seção "API Token".' },
        { t: 'Em **API Token**, clique **Add new Token** e dê o nome `kiro-fap-agente`.' },
        { t: 'Clique **Generate** e **copie o token na hora**.' },
      ],
      captura: 'Jenkins: seu nome → Configure → API Token → Add new Token',
    },
    variaveis: ['JENKINS_TOKEN'],
    terminal: { vars: ['JENKINS_TOKEN'], nota: 'A entrada antiga `jenkins` guarda o token direto no `mcp.json` (e fica desligada até ter token). Se ela passa a ler `${JENKINS_TOKEN}`: {{a confirmar}}.' },
    frase: 'quero conectar no Jenkins',
    teste: { frase: 'qual versão do Jenkins?', tool: 'jenkins_info_servidor', esperado: 'Versão, executores e fila. Para listar os jobs: "listar jobs do Jenkins".' },
    erros: [
      { sintoma: '401', causa: 'Token inválido.', solucao: 'Gere outro em seu nome → Configure → API Token.' },
      { sintoma: '404', causa: 'Nome do job errado.', solucao: 'Peça "listar jobs do Jenkins" para ver os nomes exatos.' },
      { sintoma: '`ReadTimeout` (read timeout=10)', causa: 'O servidor demorou mais de 10 s para responder.', solucao: 'Tente de novo; confira a VPN. A listagem de jobs costuma responder mesmo quando a info do servidor demora.' },
      { sintoma: '`mcp_jenkins` não importa', causa: 'Versão do pacote `mcp` incompatível.', solucao: '`py -m pip install "mcp>=1.0.0,<2.0.0"`' },
      { sintoma: 'Estágios não disponíveis', causa: 'Plugin Workflow API não instalado.', solucao: 'Use "log do último build" como alternativa.' },
    ],
    cuidados: ['**Disparar ou cancelar build** exige confirmação: o agente mostra job, branch e parâmetros e espera o "sim".'],
    confirmado: [
      { fonte: 'MCP jenkins · jenkins_listar_jobs', dado: 'Servidor `www-ci.prevnet`, pasta `MPS/FAP`, 9 jobs: `udsc_fap-backend`, `udsc_fap-frontend`, `dadp_fap-gateway`, `UDSC_FAP_INTERNET_DEV`, `UDSC_FAP_INTERNET_ENTREGA`, `UDSC_FAP_INTERNET_INCIDENTE`, `UDSC_FAP_INTRANET_DEV`, `UDSC_FAP_INTRANET_ENTREGA`, `UDSC_FAP_INTRANET_INCIDENTE`.' },
    ],
    aConfirmar: ['Versão do Jenkins (a consulta deu timeout; a documentação diz 2.235.3).'],
    capturas: ['Jenkins: seu nome → Configure → API Token → Add new Token'],
    fontes: ['README.md', '.kiro/steering/jenkins-inteligente.md', 'CHANGELOG.json (1.4.0)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'ucd',
    nome: 'UrbanCode Deploy (UCD)',
    curto: 'UCD',
    mcps: [{ id: 'ucd', rotulo: 'UCD (ucd)' }],
    grupo: 'cicd',
    icone: 'Rocket',
    cor: '#8A3FFC',
    auth: 'token',
    perfis: ['be', 'fe', 'fs', 'qa', 'tl'],
    oQueE: 'Deploys, snapshots, histórico e rollback das aplicações do FAP no IBM UrbanCode Deploy. Vem desligado até você ter um token.',
    paraQuem: 'Devs, QA e Tech Lead.',
    exemplos: ['listar aplicações UCD', 'quais snapshots do fap-backend?', 'histórico de deploys do fap-backend', 'status do deploy', 'deployar fap-backend em HML'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Conta no UCD `https://ucd.prevnet` com permissão nas aplicações do FAP.'],
    instalar: { texto: 'Na pasta do fap-agente:', ps: String.raw`cd packages\mcp-ucd
py -m pip install .` },
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Gerar seu token no UCD',
      intro: 'O token aparece **uma única vez**.',
      passos: [
        { t: 'Ligue a VPN e abra `https://ucd.prevnet`.' },
        { t: 'Clique no seu **avatar** (canto superior direito) → **Preferences**.' },
        { t: 'Aba **Authentication Tokens** → **Create Token**. Nome sugerido: `kiro-fap-agente`.' },
        { t: '**Copie o token na hora.**' },
      ],
      captura: 'UCD: avatar → Preferences → Authentication Tokens → Create Token',
    },
    variaveis: ['UCD_TOKEN'],
    terminal: { vars: ['UCD_TOKEN'], nota: 'A entrada `ucd` vem com `"disabled": true`. Depois do token, o agente liga a entrada (com seu "ok").' },
    frase: 'quero conectar no UCD',
    teste: { frase: 'listar aplicações UCD', tool: 'ucd_listar_aplicacoes', esperado: 'As aplicações do FAP (pela documentação: fap-backend, fap-frontend, fap-gateway, fap-ws-backend).' },
    erros: [
      { sintoma: '401', causa: 'Token expirado.', solucao: 'Gere outro em Preferences → Authentication Tokens.' },
      { sintoma: '403', causa: 'Sem permissão no ambiente ou aplicação.', solucao: 'Peça acesso ao administrador do UCD.' },
      { sintoma: '404', causa: 'Nome errado de aplicação ou ambiente.', solucao: 'Peça "listar aplicações UCD".' },
      { sintoma: 'Deploy "travado"', causa: 'Aguardando aprovação.', solucao: 'Peça "status do deploy"; se estiver em AWAITING_APPROVAL, quem pode aprovar decide.' },
    ],
    cuidados: [
      '**Faz deploy de verdade.** O agente confirma aplicação, ambiente e snapshot antes.',
      'Deploy em **PRD** só com confirmação explícita ("sim, pode subir para PRD").',
      '**Rollback** exige justificativa.',
    ],
    confirmado: [],
    aConfirmar: ['Nomes reais das aplicações e ambientes (o MCP `ucd` não está conectado nesta máquina).'],
    capturas: ['UCD: avatar → Preferences → Authentication Tokens → Create Token'],
    fontes: ['README.md', '.kiro/steering/ucd-deploy-inteligente.md', 'CHANGELOG.json (1.3.0)'],
  },
  // ------------------------------------------------------------------
  {
    id: 'sharepoint',
    nome: 'SharePoint da equipe',
    curto: 'SharePoint',
    mcps: [{ id: 'sharepoint-docs', rotulo: 'SharePoint (sharepoint-docs)' }],
    grupo: 'docs',
    icone: 'BookOpen',
    cor: '#038387',
    auth: 'navegador',
    perfis: ['be', 'fe', 'fs', 'esp', 'qa', 'tl'],
    oQueE: 'Busca e lê a documentação oficial da equipe FAP no SharePoint (PDF, Word, Excel, PowerPoint), sempre citando a fonte.',
    paraQuem: 'Todos os perfis.',
    exemplos: ['o que temos sobre vigência?', 'como funciona o NTEP?', 'listar documentos de atas', 'existe documentação de homologação?'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Acesso ao site `https://dataprevrj.sharepoint.com/sites/DPPM-EquipeFAP`.', 'Extensão **Cookie-Editor** no Chrome ou Edge.'],
    instalar: { texto: 'Na pasta do fap-agente:', ps: String.raw`cd packages\mcp-sharepoint-docs
py -m pip install .` },
    credencial: {
      tipo: 'navegador',
      titulo: 'Passo 1 — Levar a sessão do navegador para o agente',
      intro: 'O tenant da Dataprev exige MFA e bloqueia aplicações não registradas (erro `AADSTS65002`). Por isso o MCP usa os [[cookie|cookies]] da sua sessão já logada no navegador. Não há senha no Kiro.',
      passos: [
        { t: 'Instale a extensão **Cookie-Editor** (loja de extensões do Chrome/Edge).' },
        { t: 'Abra `https://dataprevrj.sharepoint.com/sites/DPPM-EquipeFAP` e entre com sua conta Dataprev + MFA.', ver: 'A pasta "Equipe FAP".' },
        { t: 'Clique no ícone do Cookie-Editor → **Export** (o JSON vai para a área de transferência).' },
        { t: 'No terminal, rode o script abaixo e cole o JSON **no terminal** quando ele pedir. Os cookies valem como senha: nunca cole no chat.' },
      ],
      captura: 'Cookie-Editor: botão Export na página do SharePoint',
    },
    variaveis: [],
    terminal: {
      custom: {
        texto: 'Grava a sessão do navegador para o MCP (na pasta do fap-agente):',
        ps: String.raw`py packages\mcp-sharepoint-docs\autenticar_cookies.py`,
        tela: 'O script pede o JSON dos cookies, testa a conexão e lista as pastas.',
      },
    },
    frase: 'quero conectar no SharePoint',
    teste: { frase: 'listar pastas do SharePoint', tool: 'sp_list_folders', esperado: 'As pastas de "Equipe FAP" (ex.: atas, demandas, Estudo do Negocio do FAP, DVS-acesso-BD).' },
    erros: [
      { sintoma: 'Sessão expirada / 401', causa: 'A sessão dura cerca de 8 h.', solucao: 'Abra o SharePoint no navegador, exporte os cookies de novo e rode `autenticar_cookies.py`.' },
      { sintoma: '`AADSTS65002`', causa: 'O tenant bloqueia autenticação automática.', solucao: 'Use o caminho dos cookies (`autenticar_cookies.py`).' },
      { sintoma: 'Timeout', causa: 'VPN.', solucao: 'Ligue a VPN e teste `https://dataprevrj.sharepoint.com` no navegador.' },
    ],
    cuidados: ['Somente leitura. Se não encontrar documentação, o agente diz onde buscou, não inventa.'],
    confirmado: [
      { fonte: 'MCP sharepoint-docs · sp_list_folders', dado: '31 pastas na raiz "Equipe FAP" (lista na página Fluxos → Especificação e em "o que perguntar").' },
    ],
    aConfirmar: [],
    capturas: ['Cookie-Editor: botão Export na página do SharePoint'],
    fontes: ['.kiro/steering/leitura-sharepoint-inteligente.md', '.kiro/steering/novidades-detector.md', 'docs/sharepoint-setup-guia.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'sibe',
    nome: 'Portal SIBE',
    curto: 'SIBE',
    mcps: [{ id: 'sibe', rotulo: 'SIBE (sibe)' }],
    grupo: 'docs',
    icone: 'Stethoscope',
    cor: '#168821',
    auth: 'navegador',
    perfis: [],
    oQueE: 'Consulta benefícios, CPF de beneficiário e pendências no Portal SIBE.',
    paraQuem: 'Quem precisa consultar benefícios. A documentação não associa o SIBE a um perfil específico.',
    exemplos: ['status do SIBE', 'buscar benefício NB <número>', 'minhas pendências no SIBE', 'menu do SIBE'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Acesso ao Portal SIBE (`https://psibepuapr01a.prevnet/PortalSibe`).'],
    instalar: { texto: 'Na pasta do fap-agente:', ps: String.raw`py -m pip install -e packages\mcp-sibe` },
    credencial: {
      tipo: 'navegador',
      titulo: 'Passo 1 — Nada a gerar: login no navegador',
      intro: 'O SIBE usa login CAS (CPF + senha + 2FA, ou certificado digital). Na primeira consulta o navegador abre sozinho.',
      passos: [
        { t: 'Peça "status do SIBE". Se a sessão não estiver ativa, o agente chama o login e o navegador abre na tela do CAS.' },
        { t: 'Entre normalmente (inclusive 2FA).', ver: 'O navegador volta para `localhost:9753` e a sessão é capturada.' },
        { t: 'A sessão vale cerca de 55 minutos. Depois o navegador abre de novo.' },
      ],
    },
    variaveis: [],
    terminal: { semCredencial: true },
    frase: 'quero conectar no SIBE',
    teste: { frase: 'status do SIBE', tool: 'sibe_status_conexao', esperado: 'Se a sessão está ativa.' },
    erros: [
      { sintoma: 'Navegador não abre', causa: 'Bloqueio de pop-up.', solucao: 'Use "login no SIBE" com cookies exportados pelo Cookie-Editor.' },
      { sintoma: 'Redirecionado para o CAS ao consultar', causa: 'Sessão expirou.', solucao: '"login no SIBE" para renovar.' },
      { sintoma: 'Porta 9753 em uso', causa: 'Outro programa usa a porta.', solucao: 'O agente ajusta `SIBE_CALLBACK_PORT` para `9754` no `mcp.json` (com seu "ok").' },
      { sintoma: 'Erro de conexão', causa: 'VPN.', solucao: 'Ligue a VPN e teste o portal no navegador.' },
    ],
    cuidados: ['Os dados de benefício e CPF são pessoais: não copie para fora (chat, e-mail, print).', 'O agente nunca guarda nem mostra sua senha; a sessão fica em `%APPDATA%\\mcp-sibe\\session.pkl` e não é exibida.'],
    confirmado: [],
    aConfirmar: ['Quais perfis usam o SIBE no dia a dia.'],
    capturas: [],
    fontes: ['.kiro/steering/sibe-inteligente.md', 'README.md'],
  },
  // ------------------------------------------------------------------
  {
    id: 'clarity',
    nome: 'Clarity PPM',
    curto: 'Clarity',
    mcps: [{ id: 'clarity-ppm', rotulo: 'Clarity PPM (clarity-ppm)' }],
    grupo: 'gestao',
    icone: 'Map',
    cor: '#CC092F',
    auth: 'token',
    perfis: [],
    oQueE: 'Consulta projetos, tarefas, recursos, timesheets e alocações no Broadcom Clarity PPM.',
    paraQuem: 'Quem acompanha projetos e horas. A documentação não associa o Clarity a um perfil específico.',
    exemplos: ['listar projetos do Clarity', 'buscar projeto FAP no Clarity', 'minha timesheet desta semana', 'equipe do projeto FAP'],
    antes: ['[[vpn|VPN]] Prevnet ligada.', 'Acesso ao Clarity `https://ppm.dataprev.gov.br`.'],
    instalar: { texto: 'Na pasta do fap-agente:', ps: String.raw`cd packages\mcp-clarity-ppm
py -m pip install .` },
    credencial: {
      tipo: 'token',
      titulo: 'Passo 1 — Gerar sua API Key no Clarity',
      intro: 'Com SSO habilitado, o caminho recomendado é a API Key.',
      passos: [
        { t: 'Abra o Clarity PPM no navegador.' },
        { t: 'Vá em **My Account** → aba **Security**.' },
        { t: 'Gere uma **API Key** e copie.' },
      ],
      captura: 'Clarity PPM: My Account → Security → API Key',
    },
    variaveis: ['CLARITY_API_KEY'],
    terminal: { aConfirmar: 'O `configurar-credenciais.ps1` **não** tem a variável `CLARITY_API_KEY`. O modelo de entrada fica em `templates/mcp-template.json`. Diga "quero conectar no Clarity" e o agente mostra a entrada; preencha o valor no arquivo local, nunca no chat. Caminho por variável de ambiente: {{a confirmar}}.' },
    frase: 'quero conectar no Clarity',
    teste: { frase: 'testar conexão do Clarity', tool: 'clarity_test_connection', esperado: 'Confirmação de conexão com o Clarity.' },
    erros: [
      { sintoma: '401 com Basic Auth', causa: 'Basic Auth só funciona sem SSO.', solucao: 'Use `CLARITY_AUTH_MODE=api_key` com a API Key.' },
    ],
    cuidados: ['Somente leitura pelas tools de consulta. A tool `clarity_raw_query` acessa qualquer endpoint: use com cuidado.'],
    confirmado: [],
    aConfirmar: ['Nomes exatos dos menus na versão do Clarity da Dataprev.', 'Como gravar `CLARITY_API_KEY` como variável de usuário.', 'Quais perfis usam o Clarity.'],
    capturas: ['Clarity PPM: My Account → Security → API Key'],
    fontes: ['packages/mcp-clarity-ppm/README.md', '.kiro/skills/fap-conectar/SKILL.md'],
  },
]

// Lista plana para o checklist "Minhas conexões" (16 conexões da fap-conectar).
export const CHECKLIST = CONEXOES.flatMap((c) =>
  c.mcps.map((m) => ({ id: m.id, rotulo: m.rotulo, tutorial: c.id, auth: c.auth }))
)

export function getConexao(id) {
  return CONEXOES.find((c) => c.id === id)
}
