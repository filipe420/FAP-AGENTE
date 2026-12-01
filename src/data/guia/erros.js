// Diagnóstico de erros e FAQ.
// Fonte: .kiro/skills/fap-conectar (tabela de sintomas), ferramentas-configurar ("Se algo falhar"),
// README.md (Troubleshooting), onboarding-wizard.md (Troubleshooting), READMEs dos packages.

export const SINTOMAS = [
  {
    id: '401',
    rotulo: '401 / "não autenticado"',
    causa: 'Senha ou token errado, expirado ou revogado. Ou a senha de rede foi trocada.',
    passos: [
      'Gere um token novo no sistema (veja o Passo 1 do tutorial da conexão). Para login de rede, use a senha atual.',
      'Grave no terminal: `.\\scripts\\configurar-credenciais.ps1 -Somente <VARIAVEL>`.',
      'Feche todas as janelas do Kiro e abra de novo.',
      'Teste de novo ("testar conexão do <nome>").',
    ],
    obs: 'AppDynamics com 401 e senha certa: seu login do AppD pode ser diferente do de rede. Zabbix com "Session terminated, re-login": o token não vale mais.',
  },
  {
    id: 'timeout',
    rotulo: 'Timeout / host não encontrado',
    causa: 'VPN desligada, ou o servidor demorou para responder.',
    passos: ['Ligue a VPN Prevnet.', 'Abra o endereço do sistema no navegador para ver se responde.', 'Tente de novo. O Jenkins às vezes passa de 10 s na consulta de informações do servidor.'],
  },
  {
    id: 'nao-configurado',
    rotulo: '"não configurado" / "nao configurados"',
    causa: 'A variável não existe, não foi aprovada no Kiro, ou o Kiro foi aberto antes de você gravar.',
    passos: ['Peça "minhas conexões" e veja a coluna Credenciais e "Aprovada no Kiro".', 'Se faltar a variável: primeiro `.\\scripts\\migrar-credenciais-antigas.ps1`; o que continuar faltando, `configurar-credenciais.ps1 -Somente <VAR>`.', 'Se faltar aprovar: `.\\scripts\\aprovar-variaveis-kiro.ps1 -Nomes <VAR>`.', 'Feche todas as janelas do Kiro e abra de novo.'],
  },
  {
    id: 'tools-sumiram',
    rotulo: 'As tools da conexão não aparecem no Kiro',
    causa: 'Kiro não reiniciado, variável não aprovada ou caminho errado do Python na entrada do `mcp.json`.',
    passos: ['Feche todas as janelas do Kiro e abra de novo.', 'Confira a aprovação das variáveis (Settings → "Mcp Approved Env Vars").', 'Para os MCPs `-dataprev`: o `command` precisa apontar para `%USERPROFILE%\\.fap-agente\\venvs\\dataprev\\Scripts\\python.exe`.'],
  },
  {
    id: 'modulo',
    rotulo: '`ModuleNotFoundError` (ex.: fastmcp, mcp_jenkins)',
    causa: 'A entrada usa outro Python, ou o pacote não está instalado.',
    passos: ['MCPs `-dataprev`: use o Python do venv dataprev e reinstale com `pip install -r packages\\mcp-appd-dataprev\\requirements.txt`.', 'Jenkins: `py -m pip install "mcp>=1.0.0,<2.0.0"`.', 'Pacotes antigos: `py -m pip install .` dentro da pasta do pacote.'],
  },
  {
    id: 'ssl',
    rotulo: 'Erro de SSL / handshake / certificado',
    causa: 'Servidores internos com TLS antigo, ou o proxy da Dataprev no pip/npm.',
    passos: ['Logs: troque `elasticsearch` pelo `elk-dataprev`, que trata o TLS antigo do Kibana.', 'Confira a VPN.', 'No pip, **não** desligue a verificação de certificado: mostre a mensagem a quem cuida do proxy. No npm: `setx NODE_EXTRA_CA_CERTS "<caminho do .pem da cadeia Dataprev>"` e reabra o terminal.'],
  },
  {
    id: '403',
    rotulo: '403 / sem permissão',
    causa: 'Seu usuário não tem acesso ao sistema ou ao projeto.',
    passos: ['Peça acesso ao responsável pelo sistema (Sonar: permissão Browse no projeto; ELK: papel de leitura no space; Zabbix: "Manage API tokens").', 'Até lá, o agente pode desligar a conexão (`"disabled": true`) com o seu "ok".'],
  },
  {
    id: 'teams',
    rotulo: 'Teams: o cartão não chega',
    causa: 'O destino do fluxo é o seu chat pessoal ("not a ChatThread"), ou o fluxo usa outro template.',
    passos: ['Edite o fluxo no Workflows e troque o destino para um canal ou chat com outras pessoas. A URL não muda.', 'Erro "type must be AdaptiveCard": recrie com o template "Post to a channel when a webhook request is received".'],
  },
  {
    id: 'colei',
    rotulo: 'Colei um token ou senha no chat',
    causa: 'O valor ficou no histórico da conversa.',
    passos: ['Considere o valor vazado: **revogue** no sistema e gere outro (Sonar: My Account → Security → Revoke).', 'Grave o novo pelo terminal com `configurar-credenciais.ps1`.', 'Senha de rede: troque a senha {{a confirmar}} (procedimento de troca da Dataprev).'],
  },
]

export const FAQ = [
  { p: 'O chat do Kiro não aparece.', r: '`Ctrl+Shift+I` ou View → Toggle Chat.' },
  { p: 'Os repositórios não clonam.', r: 'Conecte na VPN Prevnet primeiro.' },
  { p: 'O `mvnw` não roda no Windows.', r: 'Permissão de execução. Num PowerShell como administrador: `Set-ExecutionPolicy RemoteSigned`, e depois `.\\mvnw clean compile`. Ou use o Maven global: `mvn clean compile`.' },
  { p: 'O `npm start` falha no fap-frontend.', r: 'Dependências: apague `node_modules` e rode `npm install --legacy-peer-deps`. Porta ocupada: `netstat -ano | findstr :3000` e `taskkill /PID <pid> /F`. Node antigo: o fap-frontend pede Node 18+.' },
  { p: 'O ALM dá 404.', r: 'A URL precisa terminar em `/rm`: `https://alm.dataprev.gov.br/rm`.' },
  { p: 'A sessão do SharePoint expirou.', r: 'Ela dura cerca de 8 h. Exporte os cookies de novo pelo Cookie-Editor e rode `py packages\\mcp-sharepoint-docs\\autenticar_cookies.py`.' },
  { p: 'A sessão do SIBE expirou.', r: 'Peça "login no SIBE". A sessão dura cerca de 55 minutos.' },
  { p: 'Posso commitar o `mcp.json`?', r: 'Não. Ele está no `.gitignore` e pode ter credenciais.' },
  { p: 'A IA vai fazer commit ou push por mim?', r: 'Não. Commit, push e merge são sempre seus.' },
  { p: 'O agente vai fazer deploy em PRD sozinho?', r: 'Não. Deploy em PRD só com confirmação explícita, e rollback exige justificativa.' },
]
