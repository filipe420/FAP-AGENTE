// Novidades do FAP-AGENTE. Cópia resumida do CHANGELOG.json do fap-agente (versaoAtual 1.7.0).
// Ao sair versão nova, atualize VERSAO e acrescente no topo de VERSOES.

export const VERSAO = '1.7.0'

export const VERSOES = [
  {
    versao: '1.7.0',
    data: '2026-11-30',
    itens: [
      { titulo: 'AppDynamics (appdynamics-dataprev)', desc: 'Alertas de health rule, eventos, métricas, nós e bancos monitorados.', conexao: 'appdynamics', comandos: ['tem alerta no AppDynamics?', 'o fap-backend está lento?'] },
      { titulo: 'Zabbix (zabbix-dataprev)', desc: 'Problemas ativos, triggers, últimos valores e histórico de CPU, memória e disco.', conexao: 'zabbix', comandos: ['tem problema de infraestrutura?', 'como está o disco do host X?'] },
      { titulo: 'Teams (teams-dataprev)', desc: 'Notificações da equipe. Todo envio é mostrado e só sai depois do "sim".', conexao: 'teams', comandos: ['avisa o time no Teams', 'listar canais do Teams'] },
      { titulo: 'ELK complemento (elk-dataprev)', desc: 'Logs por job do Scheduler, filtro por `dtp.sistema` e TLS legado do Kibana.', conexao: 'elk-dataprev', comandos: ['logs do job X nas últimas 24h'] },
      { titulo: 'Sonar complemento (sonar-dataprev)', desc: 'Quality gate, métricas do painel e hotspots de segurança.', conexao: 'sonar-dataprev', comandos: ['o quality gate do fap-backend passou?'] },
      { titulo: 'Assistente de conexões (fap-conectar)', desc: 'Explica, diagnostica, configura e testa as 16 conexões, uma pergunta por vez, sem pedir senha no chat.', pagina: '/guia/minhas-conexoes', comandos: ['minhas conexões', 'testar conexões', 'quero conectar no Sonar'] },
      { titulo: 'Integração JandaIA v2.0.2', desc: 'Skills de especificação, desenvolvimento, assistente, ALM, planejamento por fatias, task board, wiki e modernização; agentes de lote; padrões e 15 fluxos.', pagina: '/guia/skills', comandos: ['menu', 'hf <nome>', 'impacto <descrição>', 'investiga o incidente de ontem às 14h', 'executar lote dos IBs ...', 'criar task ...', 'planejamento por fatias'] },
    ],
  },
  { versao: '1.6.0', data: '2026-08-27', itens: [{ titulo: 'Elasticsearch MCP Server', desc: 'Consulta de logs e índices pelo chat. Status na época: em análise para implantação.', conexao: 'elasticsearch', comandos: ['buscar logs de erro do fap-backend', 'listar índices do Elasticsearch'] }] },
  { versao: '1.5.0', data: '2026-08-26', itens: [{ titulo: 'Memória institucional', desc: 'O agente acumula conhecimento da equipe em `memorias/` (Markdown, versionado) e consulta nas sessões seguintes. Segredos nunca entram.', comandos: ['salve isso', 'o que você sabe sobre X'] }] },
  { versao: '1.4.0', data: '2026-08-26', itens: [{ titulo: 'Jenkins CI/CD', desc: '15 tools via API REST, compatível com o Jenkins 2.x da Dataprev.', conexao: 'jenkins', comandos: ['status do build do fap-backend', 'log do último build do fap-backend'] }] },
  { versao: '1.3.0', data: '2026-08-25', itens: [{ titulo: 'UrbanCode Deploy (UCD)', desc: '12 tools para deploy, rollback e aprovação.', conexao: 'ucd', comandos: ['deployar fap-backend em HML', 'histórico de deploys do fap-backend'] }] },
  { versao: '1.2.0', data: '2026-08-19', itens: [{ titulo: 'Skills de qualidade e orquestração', desc: 'Buscar e corrigir bugs, revisão adversarial, execução em lote e atualização do kit.', pagina: '/guia/skills', comandos: ['buscar bugs no módulo X', 'executar lote dos IBs X, Y, Z'] }] },
  { versao: '1.1.0', data: '2026-08-17', itens: [{ titulo: 'Leitura SharePoint', desc: 'Busca semântica em PDF, Word, Excel e PowerPoint da equipe.', conexao: 'sharepoint', comandos: ['o que temos sobre <assunto>'] }] },
  { versao: '1.0.0', data: '2026-08-11', itens: [{ titulo: 'Versão inicial', desc: 'Wizard de configuração por perfil, Oracle, ALM e SonarQube.', comandos: ['olá fap-agente'] }] },
]
