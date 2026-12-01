// Perfis do FAP-AGENTE e trilhas do assistente "O que você quer fazer?".
// Fonte: .kiro/steering/onboarding-wizard.md (Etapas 1, 2, 9 e tabela de conexões
// Dataprev por perfil), README.md (Perfis Suportados).

export const PERFIS = [
  {
    id: 'be',
    nome: 'Desenvolvedor Backend',
    icone: 'Database',
    resumo: 'Codifica em Java e Spring Boot e trabalha com o banco Oracle.',
    configura: 'Java 21, Maven, Oracle, Sonar, Jenkins, repositórios.',
    prerequisitos: ['Git', 'Java 21', 'Maven (ou o `mvnw` do projeto)', 'Python', 'Node.js'],
    diaADia: [
      { titulo: 'Implementação', comandos: ['implementar protótipo <nome>', 'Implementa o backend do IB-XX', 'Revisa a implementação do IB-XX'] },
      { titulo: 'Qualidade', comandos: ['triagem sonar', 'corrigir issue <chave>', 'corrigir todos os imports'] },
      { titulo: 'Banco', comandos: ['listar tabelas', 'descrever tabela TB_EMPRESA'] },
      { titulo: 'Build e deploy', comandos: ['status do build do fap-backend', 'log do último build do fap-backend', 'deployar fap-backend em HML'] },
      { titulo: 'Terminal', comandos: ['./mvnw clean compile', './mvnw test', './mvnw spring-boot:run'] },
    ],
    skills: ['implementar-prototipo', 'dev-implementar-be', 'dev-revisar-implementacao', 'dev-buscar-bugs', 'dev-corrigir-bugs', 'sonar-triagem-issues', 'sonar-corrigir-issue', 'dev-diagnosticar-incidente', 'fap-calculo'],
    conexoes: ['oracle', 'alm-elm', 'alm-ccm', 'sonarqube', 'sonar-dataprev', 'elasticsearch', 'elk-dataprev', 'appdynamics', 'zabbix', 'teams', 'jenkins', 'ucd', 'sharepoint'],
  },
  {
    id: 'fe',
    nome: 'Desenvolvedor Frontend',
    icone: 'Monitor',
    resumo: 'Codifica em React e faz as interfaces visuais.',
    configura: 'Node.js, npm, React, repositórios.',
    prerequisitos: ['Git', 'Node.js 18+ (LTS)', 'npm', 'Python'],
    diaADia: [
      { titulo: 'Protótipo e implementação', comandos: ['criar protótipo', 'implementar protótipo <nome>', 'Implementa o frontend do IB-XX'] },
      { titulo: 'Terminal', comandos: ['npm install', 'npm start', 'npm test'] },
      { titulo: 'ALM', comandos: ['ler IB 636391', 'listar requisitos EL'] },
      { titulo: 'Qualidade', comandos: ['triagem sonar'] },
    ],
    skills: ['prototipo-criar', 'implementar-prototipo', 'dev-implementar-fe', 'dev-gerar-catalogo', 'dev-revisar-implementacao', 'spec-gerar-prototipo'],
    conexoes: ['alm-elm', 'alm-ccm', 'sonarqube', 'sonar-dataprev', 'elasticsearch', 'elk-dataprev', 'teams', 'jenkins', 'ucd', 'sharepoint'],
  },
  {
    id: 'fs',
    nome: 'Desenvolvedor Fullstack',
    icone: 'Layers',
    resumo: 'Trabalha no backend e no frontend.',
    configura: 'Tudo do Backend e do Frontend.',
    prerequisitos: ['Git', 'Java 21', 'Maven', 'Python', 'Node.js 18+', 'npm'],
    diaADia: [
      { titulo: 'Fluxo ideal', comandos: ['ler IB <número>', 'criar protótipo', 'implementar protótipo <nome>', 'status do build do fap-backend', 'deployar fap-backend em HML'] },
      { titulo: 'Qualidade', comandos: ['triagem sonar', './mvnw clean test'] },
      { titulo: 'Deploy', comandos: ['quais snapshots do fap-backend?', 'histórico de deploys', 'rollback do fap-backend em HML'] },
    ],
    skills: ['implementar-prototipo', 'dev-implementar-be', 'dev-implementar-fe', 'dev-implementar-qa', 'dev-executar-lote', 'dev-revisar-implementacao', 'sonar-triagem-issues'],
    conexoes: ['oracle', 'alm-elm', 'alm-ccm', 'sonarqube', 'sonar-dataprev', 'elasticsearch', 'elk-dataprev', 'appdynamics', 'zabbix', 'teams', 'jenkins', 'ucd', 'sharepoint'],
  },
  {
    id: 'esp',
    nome: 'Especificador / Analista',
    icone: 'FileText',
    resumo: 'Escreve requisitos, especifica tarefas e usa o ALM.',
    configura: 'ALM ELM, ALM CCM, templates de especificação.',
    prerequisitos: ['Python (obrigatório para o ALM)', 'Git (recomendado)'],
    diaADia: [
      { titulo: 'Requisitos (ELM)', comandos: ['listar requisitos', 'buscar requisito "contestação"', 'exportar requisito 12345'] },
      { titulo: 'Work items (CCM)', comandos: ['ler IB 636391', 'especificar IB 636391'] },
      { titulo: 'Artefatos', comandos: ['hf <nome>', 'impacto <descrição>', 'Publica o HF do IB-XX no ALM', 'monta pauta de refinamento'] },
      { titulo: 'Banco (para entender os dados)', comandos: ['listar tabelas', 'descrever tabela TB_EMPRESA'] },
    ],
    skills: ['alm-ler-ib', 'spec-gerar', 'sdd-especificar-tarefas', 'sdd-analisar-impacto', 'alm-publicar-rm', 'assistente-painel', 'assistente-refinamento', 'fap-negocio'],
    conexoes: ['oracle', 'alm-elm', 'alm-ccm', 'teams', 'sharepoint'],
  },
  {
    id: 'qa',
    nome: 'QA / Testador',
    icone: 'ListChecks',
    resumo: 'Testa, valida funcionalidades e reporta bugs.',
    configura: 'Sonar, testes, Jenkins, validação.',
    prerequisitos: ['Git', 'Java (testes backend)', 'Node.js (testes frontend)', 'Python'],
    diaADia: [
      { titulo: 'Entender o que testar', comandos: ['ler IB 636391', 'listar requisitos'] },
      { titulo: 'Qualidade', comandos: ['triagem sonar', 'issues críticos', 'métricas sonar'] },
      { titulo: 'Testes', comandos: ['Implementa os testes do IB-XX', 'resultado dos testes do fap-backend', './mvnw test', 'npm test'] },
    ],
    skills: ['dev-implementar-qa', 'dev-buscar-bugs', 'sonar-triagem-issues', 'dev-revisar-implementacao', 'fap-cobertura'],
    conexoes: ['oracle', 'alm-elm', 'alm-ccm', 'sonarqube', 'sonar-dataprev', 'elasticsearch', 'elk-dataprev', 'appdynamics', 'teams', 'jenkins', 'ucd', 'sharepoint'],
  },
  {
    id: 'tl',
    nome: 'Tech Lead / Gestor',
    icone: 'Users',
    resumo: 'Supervisiona o time, acompanha métricas e toma decisões.',
    configura: 'Métricas, relatórios, Jenkins, acompanhamento.',
    prerequisitos: ['Python (relatórios e métricas)'],
    diaADia: [
      { titulo: 'Qualidade', comandos: ['triagem sonar', 'métricas sonar', 'evolução sonar'] },
      { titulo: 'Acompanhamento', comandos: ['listar requisitos', 'ler IB 636391', 'O que tem na minha sprint?'] },
      { titulo: 'Planejamento', comandos: ['planejamento por fatias', 'executar lote dos IBs X, Y, Z'] },
    ],
    skills: ['planejamento-por-fatias', 'agile-planning', 'dev-executar-lote', 'sonar-triagem-issues', 'assistente-painel', 'alm-publicar-planejamento'],
    conexoes: ['oracle', 'alm-elm', 'alm-ccm', 'sonarqube', 'sonar-dataprev', 'elasticsearch', 'elk-dataprev', 'appdynamics', 'zabbix', 'teams', 'jenkins', 'ucd', 'sharepoint', 'sibe', 'clarity'],
  },
]

export const OBJETIVOS = [
  { id: 'primeiro', rotulo: 'É meu primeiro acesso', desc: 'Instalar, abrir o projeto e configurar tudo.' },
  { id: 'conectar', rotulo: 'Configurar minhas conexões', desc: 'Ligar os sistemas que meu perfil usa.' },
  { id: 'ib', rotulo: 'Levar um IB até o deploy', desc: 'Ler, especificar, implementar, revisar e subir.' },
  { id: 'incidente', rotulo: 'Investigar um incidente', desc: 'Logs, desempenho e infraestrutura juntos.' },
  { id: 'especificar', rotulo: 'Especificar uma funcionalidade', desc: 'HF, EL, REG, CT, ET e ata.' },
  { id: 'sonar', rotulo: 'Melhorar a qualidade (Sonar)', desc: 'Triagem e correção de issues.' },
  { id: 'lia', rotulo: 'Usar na LIA', desc: 'OpenCode ou Cline com o LLM corporativo.' },
]

// Passos fixos de cada objetivo. Conexões entram filtradas pelo perfil.
export const TRILHAS = {
  primeiro: { antes: ['/guia/comecar', '/guia/credenciais'], conexoes: 'perfil', depois: ['/guia/minhas-conexoes', '/guia/perfis/:perfil'] },
  conectar: { antes: ['/guia/credenciais'], conexoes: 'perfil', depois: ['/guia/minhas-conexoes'] },
  ib: { antes: ['/guia/fluxos/ib-deploy'], conexoes: ['alm-ccm', 'alm-elm', 'jenkins', 'ucd', 'teams'], depois: ['/guia/agentes', '/guia/skills'] },
  incidente: { antes: ['/guia/fluxos/incidente'], conexoes: ['elasticsearch', 'elk-dataprev', 'appdynamics', 'zabbix', 'teams'], depois: ['/guia/problemas'] },
  especificar: { antes: ['/guia/fluxos/especificacao'], conexoes: ['alm-elm', 'alm-ccm', 'sharepoint', 'oracle'], depois: ['/guia/skills'] },
  sonar: { antes: ['/guia/fluxos/sonar'], conexoes: ['sonarqube', 'sonar-dataprev'], depois: ['/guia/skills'] },
  lia: { antes: ['/guia/lia', '/guia/credenciais'], conexoes: [], depois: [] },
}

export function getPerfil(id) {
  return PERFIS.find((p) => p.id === id)
}
