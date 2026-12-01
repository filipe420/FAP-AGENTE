// Catálogo de skills do FAP-AGENTE.
// Fonte: front-matter (description) de cada .kiro/skills/*/SKILL.md, docs/COMO-USAR.md
// (Comandos rápidos), README.md e CHANGELOG.json (comandosNovos).
// Quando a documentação não traz uma frase de gatilho, o exemplo é pedir pelo nome da skill.

export const GRUPOS_SKILL = [
  { id: 'dev', rotulo: 'Desenvolvimento' },
  { id: 'spec', rotulo: 'Especificação' },
  { id: 'alm', rotulo: 'ALM' },
  { id: 'sonar', rotulo: 'Sonar' },
  { id: 'prototipo', rotulo: 'Protótipo' },
  { id: 'calculo', rotulo: 'Cálculo FAP' },
  { id: 'certifica', rotulo: 'FAP Certifica' },
  { id: 'incidente', rotulo: 'Incidentes' },
  { id: 'planejamento', rotulo: 'Planejamento' },
  { id: 'board', rotulo: 'Task board' },
  { id: 'wiki', rotulo: 'Wiki' },
  { id: 'mod', rotulo: 'Modernização (só legado)' },
  { id: 'assistente', rotulo: 'Assistente' },
  { id: 'setup', rotulo: 'Conexões e setup' },
]

const T = ['be', 'fe', 'fs', 'esp', 'qa', 'tl']
const DEV = ['be', 'fe', 'fs']

export const SKILLS = [
  // Desenvolvimento
  { id: 'dev-implementar-be', grupo: 'dev', perfis: ['be', 'fs'], oQueFaz: 'Implementa uma tarefa de backend a partir dos artefatos SDD, nas camadas Controller → Service → Repository (Spring Boot).', gatilhos: ['Implementa o backend do IB-XX', 'Cria o endpoint de exclusão de servidor'] },
  { id: 'dev-implementar-fe', grupo: 'dev', perfis: ['fe', 'fs'], oQueFaz: 'Implementa uma tarefa de frontend a partir dos artefatos SDD, no padrão GOV.BR DS com Material-UI 4.', gatilhos: ['Implementa o frontend do IB-XX', 'Ajusta o formulário de cadastro'] },
  { id: 'dev-implementar-qa', grupo: 'dev', perfis: ['qa', 'fs'], oQueFaz: 'Gera testes funcionais de API e E2E a partir dos cenários BDD da HF.', gatilhos: ['Implementa os testes do IB-XX', 'Automatiza os cenários da fatia F-03'] },
  { id: 'dev-revisar-implementacao', grupo: 'dev', perfis: [...DEV, 'qa', 'tl'], oQueFaz: 'Revisão adversarial código × especificação com a rubrica A–L. Veredito APROVADO ou REVISAR.', gatilhos: ['Revisa a implementação do IB-XX', 'Faz um code review do que eu alterei'] },
  { id: 'dev-buscar-bugs', grupo: 'dev', perfis: [...DEV, 'qa'], oQueFaz: 'Analisa o código do fap-backend ou fap-frontend por escopo e reporta bugs reais com severidade e sugestão de correção.', gatilhos: ['buscar bugs no módulo X', 'Busca bugs no IB-XX'] },
  { id: 'dev-corrigir-bugs', grupo: 'dev', perfis: DEV, oQueFaz: 'Lê um relatório `BUGS-*.md`, corrige item a item em ordem e revisa para não criar bug novo.', gatilhos: ['corrigir bugs do arquivo BUGS-X.md', 'Corrige os bugs do IB-XX'] },
  { id: 'dev-executar-lote', grupo: 'dev', perfis: [...DEV, 'tl'], oQueFaz: 'Orquestra vários IBs com grafo banco → BE ‖ FE → QA → revisão, worktrees isoladas e circuit breaker.', gatilhos: ['executar lote dos IBs X, Y, Z', 'Execute o lote da Sprint N'] },
  { id: 'dev-registrar-retrabalho', grupo: 'dev', perfis: DEV, oQueFaz: 'Registra correções pedidas depois que a implementação já tinha sido aprovada e propõe virar regra quando se repete.', gatilhos: ['registra retrabalho de implementação'] },
  { id: 'dev-gerar-catalogo', grupo: 'dev', perfis: ['fe', 'fs'], oQueFaz: 'Gera ou atualiza o catálogo de componentes React do fap-frontend, usado para protótipos fiéis ao FAP real.', gatilhos: ['Gera catálogo de componentes'] },
  { id: 'fap-cobertura', grupo: 'dev', perfis: ['be', 'fs', 'qa'], oQueFaz: 'Eleva a cobertura de testes unitários até 80% sem alterar código de produção (Java, Maven, JaCoCo).', gatilhos: ['Peça pelo nome: "fap-cobertura"'] },

  // Especificação
  { id: 'spec-gerar', grupo: 'spec', perfis: ['esp'], oQueFaz: 'Ponto de entrada da especificação: gera HF, EL, ET, REG, CT, ata de reunião e protótipo, e aprova ou revisa artefatos.', gatilhos: ['hf <nome>'] },
  { id: 'sdd-especificar-tarefas', grupo: 'spec', perfis: ['esp', ...DEV], oQueFaz: 'Gera requirements, design e tasks de um IB em três tarefas (BE, FE, QA). Para P0/P1 gera um fast-track único.', gatilhos: ['Especifica o IB-XX', 'Gera tasks do IB-XX'] },
  { id: 'sdd-especificar-migracao', grupo: 'spec', perfis: ['esp'], oQueFaz: 'Para IB de migração de legado: extrai HF, EL e REG do código antigo, publica no ALM e gera as tarefas BE/FE/QA.', gatilhos: ['Vamos trabalhar no IB-XX (o alm-ler-ib encaminha quando o IB é de migração)'] },
  { id: 'sdd-especificar-visao', grupo: 'spec', perfis: ['esp'], oQueFaz: 'Gera o Documento de Visão (markdown e Word no padrão Dataprev) a partir do insumo do cliente.', gatilhos: ['Peça pelo nome: "documento de visão"'] },
  { id: 'sdd-analisar-impacto', grupo: 'spec', perfis: ['esp', ...DEV], oQueFaz: 'Analisa o impacto de uma mudança no banco, no ALM e nos artefatos locais.', gatilhos: ['impacto <descrição>', 'Analisa impacto de X'] },
  { id: 'fap-negocio', grupo: 'spec', perfis: ['esp'], oQueFaz: 'Regras de negócio, fluxos e glossário do domínio FAP, usados ao gerar HF, REG e ET.', gatilhos: ['Usada automaticamente pelas skills de especificação'] },

  // ALM
  { id: 'alm-ler-ib', grupo: 'alm', perfis: T, oQueFaz: 'Lê um IB pelo número, identifica se é Migração, Corretiva ou Melhoria e chama a skill de especificação certa.', gatilhos: ['ler IB 636391', 'Vamos trabalhar no IB-XX'] },
  { id: 'alm-publicar-rm', grupo: 'alm', perfis: ['esp'], oQueFaz: 'Publica HF, EL, ET e REG no ALM (OSLC RM) e devolve o ID e a URL do artefato. Cria item de verdade: pede confirmação.', gatilhos: ['Publica o HF do IB-XX no ALM'] },
  { id: 'alm-publicar-planejamento', grupo: 'alm', perfis: ['tl', 'esp'], oQueFaz: 'Publica IBs e Tasks do planejamento ágil no EWM, com vínculo pai-filho e sprint. Tem simulação (dry-run).', gatilhos: ['Peça pelo nome: "publicar planejamento no ALM"'] },

  // Sonar
  { id: 'sonar-triagem-issues', grupo: 'sonar', perfis: [...DEV, 'qa', 'tl'], oQueFaz: 'Triagem dos issues do fap-backend no SonarQube por severidade e tipo, com plano de ataque priorizado.', gatilhos: ['triagem sonar', 'issues críticos'] },
  { id: 'sonar-corrigir-issue', grupo: 'sonar', perfis: DEV, oQueFaz: 'Corrige um issue do Sonar no fap-backend com análise de impacto em todo o projeto.', gatilhos: ['corrigir issue <chave>', 'corrigir todos os imports'] },

  // Protótipo
  { id: 'prototipo-criar', grupo: 'prototipo', perfis: ['fe', 'fs', 'esp'], oQueFaz: 'Wizard que cria protótipos visualmente idênticos ao FAP oficial (React + gov.br).', gatilhos: ['criar protótipo'] },
  { id: 'implementar-prototipo', grupo: 'prototipo', perfis: DEV, oQueFaz: 'Transforma um protótipo em código real: relatório de impacto, BE + FE integrados, testes (≥ 80%) e Sonar.', gatilhos: ['implementar protótipo <nome-do-prototipo>'] },
  { id: 'spec-gerar-prototipo', grupo: 'prototipo', perfis: ['esp', 'fe'], oQueFaz: 'Gera protótipo HTML visual e depois o React (.tsx) a partir do HTML validado, com confirmação.', gatilhos: ['Gera o React da tela X'] },
  { id: 'prototype-setup', grupo: 'prototipo', perfis: ['fe', 'esp'], oQueFaz: 'Cria a base de prototipação copiando e simplificando os componentes da UI real (sem auth, dados mock).', gatilhos: ['Peça pelo nome: "prototipo-setup"'] },

  // Cálculo FAP
  { id: 'fap-calculo', grupo: 'calculo', perfis: ['be', 'fs', 'tl'], oQueFaz: 'Análise e diagnóstico do pipeline de cálculo do FAP: fases, packages Oracle, regras e comandos operacionais.', gatilhos: ['analisar cálculo FAP', 'testar fase [número]', 'diagnosticar divergência', 'status do cálculo'] },

  // FAP Certifica
  { id: 'fap-certifica-implementar', grupo: 'certifica', perfis: DEV, oQueFaz: 'Implementa a conferência de uma fase de extração do FAP contra uma API parceira, no padrão aprovado da fase 6 (Estabelecimentos × CNIS-PJ).', gatilhos: ['implementar certifica', 'conferir extração', 'nova vigência certifica'] },

  // Incidentes
  { id: 'dev-diagnosticar-incidente', grupo: 'incidente', perfis: ['be', 'fs', 'qa', 'tl'], oQueFaz: 'Cruza logs (ELK), métricas (AppDynamics) e alertas (Zabbix), monta a linha do tempo e lista hipóteses por evidência. Só leitura.', gatilhos: ['investiga o incidente de ontem às 14h', 'por que o job X caiu?', 'está dando erro 500 em produção'] },

  // Planejamento
  { id: 'agile-planning', grupo: 'planejamento', perfis: ['tl'], oQueFaz: 'Planejamento Scrum: backlog, estimativa Fibonacci, sprints com entregáveis e 20% de reserva; exporta Excel.', gatilhos: ['Peça pelo nome: "planejamento ágil"'] },
  { id: 'agile-planning-generator', grupo: 'planejamento', perfis: ['tl'], oQueFaz: 'Instala ou atualiza a skill de planejamento ágil no repositório de docs do projeto.', gatilhos: ['Peça pelo nome: "instalar planejamento ágil"'] },
  { id: 'planejamento-por-fatias', grupo: 'planejamento', perfis: ['tl'], oQueFaz: 'Planejamento por fatias verificáveis para trabalho com agentes de IA: marcos, fatias, regras, decisões e planilha de acompanhamento.', gatilhos: ['planejamento por fatias'] },
  { id: 'planejamento-fatias-instalar', grupo: 'planejamento', perfis: ['tl'], oQueFaz: 'Instala a skill de planejamento por fatias e os scripts da planilha.', gatilhos: ['Peça pelo nome: "planejamento-fatias-instalar"'] },

  // Task board
  { id: 'board-instalar', grupo: 'board', perfis: ['tl'], oQueFaz: 'Instala o task board git-native (cada task é um `.md`; o `tasks/board.html` lê do disco).', gatilhos: ['Peça pelo nome: "board-instalar"'] },
  { id: 'board-gerar-task', grupo: 'board', perfis: T, oQueFaz: 'Cria cards de task: modo rápido (uma frase → 1 card) ou modo spec (HF → vários cards, com aprovação).', gatilhos: ['criar task ...'] },
  { id: 'board-implementar-task', grupo: 'board', perfis: DEV, oQueFaz: 'Lê um card, propõe plano por camada e implementa, registrando o progresso.', gatilhos: ['Peça pelo nome: "implementar task TASK-001"'] },
  { id: 'board-atualizar-task', grupo: 'board', perfis: DEV, oQueFaz: 'Registra o progresso no card ao fim de cada etapa. É chamada pela própria IA.', gatilhos: ['Automática durante a implementação'] },
  { id: 'board-arquivar-sprint', grupo: 'board', perfis: ['tl'], oQueFaz: 'Encerra a sprint: move os cards concluídos para `tasks/arquivo/sprint-N/` e realoca os pendentes.', gatilhos: ['Peça pelo nome: "arquivar sprint"'] },

  // Wiki
  { id: 'wiki-gerar-pagina', grupo: 'wiki', perfis: ['esp', 'tl'], oQueFaz: 'Gera uma página nova da wiki de produto mantendo o padrão visual e de conteúdo.', gatilhos: ['Peça pelo nome: "gerar página da wiki sobre <fluxo>"'] },

  // Modernização
  { id: 'mod-diagnosticar', grupo: 'mod', perfis: ['be', 'tl'], oQueFaz: 'Diagnóstico de modernização in-place de um sistema Java legado. Só leitura.', gatilhos: ['Peça pelo nome: "mod-diagnosticar no fap-ws-backend"'] },
  { id: 'mod-planejar', grupo: 'mod', perfis: ['be', 'tl'], oQueFaz: 'Planeja a modernização em saltos incrementais (ex.: Java 8 → 11 → 17 → 21).', gatilhos: ['Peça pelo nome: "mod-planejar"'] },
  { id: 'mod-gerar-plano', grupo: 'mod', perfis: ['be'], oQueFaz: 'Gera o `migration-plan.yml` por módulo Maven.', gatilhos: ['Peça pelo nome: "mod-gerar-plano"'] },
  { id: 'mod-gerar-receita', grupo: 'mod', perfis: ['be'], oQueFaz: 'Deriva receitas OpenRewrite do plano, roda dry-run, aplica e dispara os gates.', gatilhos: ['Peça pelo nome: "mod-gerar-receita"'] },
  { id: 'mod-preservacao-funcional', grupo: 'mod', perfis: ['be', 'qa'], oQueFaz: 'Gate: confere se o comportamento foi preservado entre o legado e o modernizado.', gatilhos: ['Peça pelo nome: "mod-preservacao-funcional"'] },
  { id: 'mod-quality-gate-seguranca', grupo: 'mod', perfis: ['be'], oQueFaz: 'Gate: confere o quality gate de segurança (SonarQube) no código modernizado.', gatilhos: ['Peça pelo nome: "mod-quality-gate-seguranca"'] },
  { id: 'openrewrite-patterns', grupo: 'mod', perfis: ['be'], oQueFaz: 'Catálogo de receitas OpenRewrite por tipo de salto. Usada pela `mod-gerar-receita`.', gatilhos: ['Usada automaticamente pela trilha'] },
  { id: 'fap-modernizacao', grupo: 'mod', perfis: ['be', 'tl'], oQueFaz: 'Estado vivo da modernização: alvo, saltos aplicados, decisões.', gatilhos: ['Usada automaticamente pela trilha'] },
  { id: 'modernizacao-instalar', grupo: 'mod', perfis: ['tl'], oQueFaz: 'Instala a trilha de modernização. Só para legado (ex.: `fap-ws-backend`); o `fap-backend` já está em Java 21.', gatilhos: ['Peça pelo nome: "modernizacao-instalar"'] },

  // Assistente
  { id: 'assistente-menu', grupo: 'assistente', perfis: T, oQueFaz: 'Mostra os comandos disponíveis por categoria.', gatilhos: ['menu', 'ajuda', 'menu <categoria>'] },
  { id: 'assistente-painel', grupo: 'assistente', perfis: ['esp', 'tl'], oQueFaz: 'Painel de status dos artefatos da funcionalidade, lido do `ESTADO_ARTEFATOS.md`.', gatilhos: ['painel'] },
  { id: 'assistente-consistencia', grupo: 'assistente', perfis: ['esp'], oQueFaz: 'Confere se o `ESTADO_ARTEFATOS.md` bate com os arquivos reais.', gatilhos: ['verifica consistência'] },
  { id: 'assistente-comparar', grupo: 'assistente', perfis: ['esp'], oQueFaz: 'Compara duas versões de um artefato (uma pode estar no ALM).', gatilhos: ['compara versão X com Y'] },
  { id: 'assistente-refinamento', grupo: 'assistente', perfis: ['esp', 'tl'], oQueFaz: 'Gera a pauta de refinamento com pendências classificadas e priorizadas.', gatilhos: ['monta pauta de refinamento'] },
  { id: 'assistente-encerrar', grupo: 'assistente', perfis: T, oQueFaz: 'Encerra a sessão: confere o estado dos artefatos, resume e lista pendências.', gatilhos: ['encerrar'] },
  { id: 'assistente-registrar-retrabalho', grupo: 'assistente', perfis: ['esp'], oQueFaz: 'Registra correções pedidas em artefatos de especificação já aprovados.', gatilhos: ['registra retrabalho neste IB'] },

  // Conexões e setup
  { id: 'fap-conectar', grupo: 'setup', perfis: T, oQueFaz: 'Assistente de conexões: explica, diagnostica, configura e testa as 16 conexões, uma pergunta por vez, sem pedir senha no chat.', gatilhos: ['minhas conexões', 'testar conexões', 'quero conectar no Sonar', 'o MCP não está funcionando'] },
  { id: 'ferramentas-configurar', grupo: 'setup', perfis: T, oQueFaz: 'Instala e configura os MCPs Dataprev (Sonar, ELK, AppDynamics, Zabbix, Teams) passo a passo.', gatilhos: ['instala o MCP do Sonar', 'configura o ELK', 'configura todos os MCPs'] },
  { id: 'leitura-sharepoint', grupo: 'setup', perfis: T, oQueFaz: 'Busca semântica na documentação da equipe no SharePoint, com fontes rastreáveis.', gatilhos: ['o que temos sobre <assunto>', 'como funciona <conceito>'] },
  { id: 'banco-setup', grupo: 'setup', perfis: ['be', 'tl'], oQueFaz: 'Configura o MCP de banco do projeto: detecta o SGBD, localiza a configuração e valida a conexão.', gatilhos: ['Peça pelo nome: "banco-setup"'] },
  { id: 'project-dev-setup', grupo: 'setup', perfis: ['tl'], oQueFaz: 'Wizard de bootstrap do workflow com IA para um projeto novo (steering, skills, protótipo, ALM).', gatilhos: ['Peça pelo nome: "projeto-setup"'] },
  { id: 'steering-generator', grupo: 'setup', perfis: ['tl'], oQueFaz: 'Analisa o repositório e gera o steering técnico a partir do código real.', gatilhos: ['Peça pelo nome: "steering-gerar"'] },
  { id: 'ecc-atualizar', grupo: 'setup', perfis: ['tl'], oQueFaz: 'Instala ou atualiza as skills de boas práticas ECC no projeto.', gatilhos: ['instala as skills ECC'] },
  { id: 'fap-atualizar', grupo: 'setup', perfis: ['tl'], oQueFaz: 'Instala ou atualiza as skills do FAP-AGENTE num projeto-alvo, preservando customizações.', gatilhos: ['atualizar fap-agente'] },
]
