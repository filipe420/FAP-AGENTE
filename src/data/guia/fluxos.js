// Fluxos completos e agentes.
// Fonte: docs/COMO-USAR.md, README.md (fluxos Jenkins → UCD e Implementar Protótipo),
// descrições das skills, docs/notificacoes.md, agents/*.md, .kiro/agents/*.json.

export const FLUXOS = [
  {
    id: 'ib-deploy',
    nome: 'Do IB ao deploy',
    icone: 'Route',
    resumo: 'Ler o IB, especificar, implementar, revisar, conferir o build e subir para HML.',
    regra: 'A IA nunca avança uma fase sem apresentar o plano e esperar o seu "ok".',
    passos: [
      { titulo: 'Entrar no IB', frase: 'Vamos trabalhar no IB-XX', skill: 'alm-ler-ib', desc: 'Lê o IB no EWM, classifica (Migração, Melhoria ou Corretiva) e mostra um resumo.' },
      { titulo: 'Especificar', frase: 'Especifica o IB-XX', skill: 'sdd-especificar-tarefas', desc: 'Gera HF, EL e REG em `docs/specs/IB-XX/` e o `ESTADO_ARTEFATOS.md`.' },
      { titulo: 'Gerar tasks técnicas', frase: 'Gera tasks do IB-XX', skill: 'sdd-especificar-tarefas', desc: 'requirements, design e tasks por camada: backend, frontend e QA.' },
      { titulo: 'Implementar', frase: 'Implementa o backend do IB-XX', skill: 'dev-implementar-be', desc: 'Também: "Implementa o frontend do IB-XX" e "Implementa os testes do IB-XX". No fim a skill roda a revisão adversarial (diga "sem revisão" para pular).' },
      { titulo: 'Revisar', frase: 'Revisa a implementação do IB-XX', skill: 'dev-revisar-implementacao', desc: 'Rubrica A–L. Veredito APROVADO ou REVISAR.' },
      { titulo: 'Build passou?', frase: 'status do build do fap-backend', skill: null, conexao: 'jenkins', desc: 'Depois: "resultado dos testes do fap-backend" para ver se há falhas.' },
      { titulo: 'Versão no UCD', frase: 'quais snapshots do fap-backend?', skill: null, conexao: 'ucd', desc: 'Confere se a versão chegou ao UCD.' },
      { titulo: 'Subir para HML', frase: 'deployar fap-backend em HML', skill: null, conexao: 'ucd', desc: 'O agente confirma aplicação, ambiente e snapshot e espera o "sim". Depois: "status do deploy".', cuidado: true },
      { titulo: 'Fechar', frase: 'encerrar', skill: 'assistente-encerrar', desc: 'Marca o IB como feito na sprint, atualiza o estado dos artefatos e registra o contexto.' },
    ],
    extra: 'Vários IBs de uma vez: "Execute o lote da Sprint N" (skill `dev-executar-lote`, veja Agentes).',
  },
  {
    id: 'incidente',
    nome: 'Diagnóstico de incidente',
    icone: 'Stethoscope',
    resumo: 'Cruzar logs (ELK), desempenho (AppDynamics) e infraestrutura (Zabbix) numa linha do tempo.',
    regra: 'Só leitura: a skill não altera código, não reinicia nada e não cria nada.',
    passos: [
      { titulo: 'Descrever o sintoma', frase: 'investiga o incidente de ontem às 14h', skill: 'dev-diagnosticar-incidente', desc: 'Também vale: "por que o job X caiu?" ou "está dando erro 500 em produção".' },
      { titulo: 'Logs', frase: 'logs do job X nas últimas 24h', skill: null, conexao: 'elk-dataprev', desc: 'Busca por job, por nível de erro e pelo campo `dtp.sistema`.' },
      { titulo: 'Desempenho', frase: 'tem alerta no AppDynamics?', skill: null, conexao: 'appdynamics', desc: 'Violações de health rule, eventos e métricas no período.' },
      { titulo: 'Infraestrutura', frase: 'tem problema de infraestrutura?', skill: null, conexao: 'zabbix', desc: 'Problemas ativos, CPU, memória e disco do host.' },
      { titulo: 'Hipóteses', frase: null, skill: 'dev-diagnosticar-incidente', desc: 'Linha do tempo única, stack trace ligado a arquivo e linha do repositório, hipóteses ordenadas por evidência e confiança. Relatório `BUGS-incidente-*.md`.' },
      { titulo: 'Avisar o time (opcional)', frase: null, skill: null, conexao: 'teams', desc: 'O agente oferece a notificação N-03 (incidente diagnosticado). Só envia com "sim".', cuidado: true },
      { titulo: 'Corrigir', frase: 'corrigir bugs do arquivo BUGS-X.md', skill: 'dev-corrigir-bugs', desc: 'A correção é outra etapa, com outra skill.' },
    ],
  },
  {
    id: 'especificacao',
    nome: 'Especificação (HF, EL, REG, CT, ET)',
    icone: 'FileText',
    resumo: 'Gerar e publicar os artefatos de especificação de uma funcionalidade.',
    regra: 'Padrões de cada artefato em `docs/padroes/` (padrao-hf, -el, -et, -reg, -ct, -ata) e passo a passo em `docs/fluxos/` (fluxo-hf, -el, -et, -reg, -ct, -reuniao, -publicacao, -impacto, -aprovar-revisar).',
    passos: [
      { titulo: 'Ler o IB', frase: 'ler IB 636391', skill: 'alm-ler-ib', desc: 'Entende o pedido e encaminha para a skill certa.' },
      { titulo: 'Ver o que já existe', frase: 'buscar requisito "contestação"', skill: null, conexao: 'alm-elm', desc: 'Antes de criar, procure: o requisito pode já existir.' },
      { titulo: 'Consultar a documentação', frase: 'o que temos sobre contestação?', skill: 'leitura-sharepoint', conexao: 'sharepoint', desc: 'A pasta "Estudo do Negocio do FAP" concentra regras, cálculos e fluxos.' },
      { titulo: 'Analisar impacto', frase: 'impacto <descrição>', skill: 'sdd-analisar-impacto', desc: 'Banco, ALM e artefatos locais afetados.' },
      { titulo: 'Gerar a HF', frase: 'hf <nome>', skill: 'spec-gerar', desc: 'O mesmo hub gera EL, ET, REG, CT, ata e protótipo.' },
      { titulo: 'Acompanhar', frase: 'painel', skill: 'assistente-painel', desc: 'Status dos artefatos e IDs no ALM.' },
      { titulo: 'Publicar no ALM', frase: 'Publica o HF do IB-XX no ALM', skill: 'alm-publicar-rm', desc: 'Cria o artefato no ALM e devolve ID e URL. Pede confirmação.', cuidado: true },
      { titulo: 'Refinar', frase: 'monta pauta de refinamento', skill: 'assistente-refinamento', desc: 'Pendências priorizadas para a reunião com o cliente ou da equipe.' },
    ],
  },
  {
    id: 'sonar',
    nome: 'Triagem e correção Sonar',
    icone: 'ShieldCheck',
    resumo: 'Ver os issues, priorizar e corrigir sem quebrar outras classes.',
    regra: 'Toda correção passa por análise de impacto antes.',
    passos: [
      { titulo: 'Quality gate', frase: 'o quality gate do fap-backend passou?', skill: null, conexao: 'sonar-dataprev', desc: 'Resumo rápido com as condições.' },
      { titulo: 'Triagem', frase: 'triagem sonar', skill: 'sonar-triagem-issues', desc: 'Agrupa por severidade e tipo e gera o plano de ataque.' },
      { titulo: 'Os mais graves', frase: 'issues críticos', skill: 'sonar-triagem-issues', desc: 'Só CRITICAL e BLOCKER.' },
      { titulo: 'Vitória rápida', frase: 'corrigir todos os imports', skill: 'sonar-corrigir-issue', desc: 'Remove imports não usados em lote.' },
      { titulo: 'Corrigir um issue', frase: 'corrigir issue <chave>', skill: 'sonar-corrigir-issue', desc: 'Lê o problema, localiza o código, analisa o impacto e corrige.' },
      { titulo: 'Acompanhar', frase: 'métricas sonar', skill: null, conexao: 'sonarqube', desc: 'Cobertura, duplicação, bugs e vulnerabilidades.' },
    ],
  },
  {
    id: 'prototipo',
    nome: 'Protótipo até o código',
    icone: 'Sparkles',
    resumo: 'Criar o protótipo, validar com o time e transformar em código real.',
    regra: 'O agente apresenta o relatório de impacto e espera sua confirmação antes de implementar.',
    passos: [
      { titulo: 'Criar o protótipo', frase: 'criar protótipo', skill: 'prototipo-criar', desc: 'Wizard conversacional; visual idêntico ao FAP oficial.' },
      { titulo: 'Validar', frase: null, skill: null, desc: 'Validar o visual com o time.' },
      { titulo: 'Implementar', frase: 'implementar protótipo <nome-do-prototipo>', skill: 'implementar-prototipo', desc: 'Analisa o protótipo, o backend, o frontend e o banco; mostra o relatório de impacto; implementa BE (Controller → Service → Repository → DTO) e FE (Componente → Service → Rota); cria testes (≥ 80%) e verifica o Sonar.' },
      { titulo: 'Build e HML', frase: 'status do build do fap-backend', skill: null, conexao: 'jenkins', desc: 'CI verde? Depois "deployar fap-backend em HML".' },
    ],
    extra: 'Na especificação, a skill `spec-gerar-prototipo` gera o protótipo HTML e depois o React (.tsx) a partir do HTML validado.',
  },
]

export const AGENTES = [
  { id: 'fap-agente', nome: 'fap-agente', papel: 'Agente principal', desc: 'Assistente de desenvolvimento do FAP: acessa banco Oracle, ALM, SonarQube, SharePoint, Jenkins, UCD e mais, com memória institucional e wizard de onboarding por perfil.', escreve: true },
  { id: 'fap-orquestrador', nome: 'fap-orquestrador', papel: 'Orquestrador de lote', desc: 'Executa o grafo de vários IBs (banco → BE ‖ FE → QA → revisão), delega aos implementadores e ao revisor, aplica até 2 tentativas por IB com circuit breaker e só marca `tasks.md` depois do APROVADO.', escreve: true },
  { id: 'fap-implementador-be', nome: 'fap-implementador-be', papel: 'Implementador backend', desc: 'Implementa a camada BE de um IB (Java 21 + Spring Boot 3.2, Controller → Service → Repository, Oracle) seguindo a `dev-implementar-be`. Sob orquestração, não marca `tasks.md`.', escreve: true },
  { id: 'fap-implementador-fe', nome: 'fap-implementador-fe', papel: 'Implementador frontend', desc: 'Implementa a camada FE (React 17 + Material-UI 4 + GOV.BR DS) seguindo a `dev-implementar-fe` e os padrões do fap-frontend.', escreve: true },
  { id: 'fap-implementador-qa', nome: 'fap-implementador-qa', papel: 'Implementador QA', desc: 'Implementa testes funcionais de API e E2E a partir dos cenários BDD da HF, seguindo a `dev-implementar-qa`.', escreve: true },
  { id: 'fap-revisor', nome: 'fap-revisor', papel: 'Revisor adversarial', desc: 'Julga código × especificação com a rubrica A–L e emite APROVADO ou REVISAR. **Não tem permissão de escrita.**', escreve: false },
]

export const LOTE = {
  frase: 'Execute o lote da Sprint N',
  grafo: ['Banco (DDL como especificação)', 'Backend ‖ Frontend', 'QA', 'Revisão (judge)'],
  regras: [
    'Cada camada vai para o seu implementador; a revisão vai para o `fap-revisor`, que recebe só o diff e os artefatos de spec, nunca o raciocínio dos implementadores.',
    'Até 2 tentativas por IB. Se um IB crítico falha, o circuit breaker para o lote.',
    'Só o orquestrador marca `tasks.md`, e só depois do APROVADO.',
    'A IA nunca executa DDL: ela vai como especificação para a Administração de Dados.',
    'Nada de merge nem push: a branch pronta (base `desenvolvimento`) é entregue a você.',
    'Log em `.kiro/lote-log.md` na raiz do fap-backend. Ao concluir um IB, o agente oferece a notificação N-02 no Teams (só com "sim").',
  ],
}
