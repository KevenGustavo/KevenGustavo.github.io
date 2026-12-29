export type Lang = 'en' | 'pt';

export interface BilingualText {
  en: string;
  pt: string;
}

export interface ArchitectureStage {
  label: string;
  tech: string;
  detail: BilingualText;
}

export interface RefineryScenario {
  id: string;
  index: string;
  tabLabel: BilingualText;
  context: BilingualText;
  pipelineStep: BilingualText;
  before: {
    heading: BilingualText;
    summary: BilingualText;
    headers: string[];
    rows: string[][];
    footnote: BilingualText;
  };
  after: {
    heading: BilingualText;
    summary: BilingualText;
    headers: string[];
    rows: string[][];
    metricValue: string;
    metricLabel: BilingualText;
    footnote: BilingualText;
  };
}

export interface ProjectCase {
  id: string;
  index: string;
  repo: string;
  featured?: boolean;
  category: 'mds' | 'ha' | 'cloud' | 'fullstack';
  categoryLabel: BilingualText;
  title: BilingualText;
  plainTitle: BilingualText;
  plainSummary: BilingualText;
  businessOutcome: BilingualText;
  headlineMetric: string;
  headlineMetricLabel: BilingualText;
  role: BilingualText;
  year: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  pdfCard?: string;
  previewKey?: 'ecommerce' | 'vigitel' | 'movielens';
  previewCaption?: BilingualText;
  stages: ArchitectureStage[];
  problem: BilingualText;
  constraints: BilingualText;
  decisions: {
    title: BilingualText;
    detail: BilingualText;
  }[];
  results: BilingualText[];
  reproducibility: BilingualText;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyContext: BilingualText;
  role: BilingualText;
  period: BilingualText;
  location: string;
  stack: string[];
  bullets: BilingualText[];
}

export interface ConsultingOffer {
  id: string;
  index: string;
  tag: BilingualText;
  title: BilingualText;
  outcome: BilingualText;
  deliverables: BilingualText[];
  proofLink: {
    label: BilingualText;
    caseId: string;
  };
  mailtoSubject: BilingualText;
}

export const PROFILE = {
  name: 'Keven Gomes',
  fullName: 'Keven Gustavo Dos Santos Gomes',
  email: 'kevengustavo2012@gmail.com',
  githubUrl: 'https://github.com/KevenGustavo',
  linkedinUrl: 'https://www.linkedin.com/in/keven-gomes',
  siteUrl: 'https://kevengustavo.github.io',
  location: {
    en: 'São Luís, Brazil (UTC-3)',
    pt: 'São Luís, Brasil (UTC-3)',
  },
  roleTitle: {
    en: 'Data Engineer',
    pt: 'Engenheiro de Dados',
  },
  heroProof: [
    {
      value: '99.99%+',
      label: {
        en: 'Database uptime across 200+ retail stores',
        pt: 'Uptime de banco em 200+ lojas de varejo',
      },
      meta: {
        en: 'Pulse · Docker, HAProxy, PgBouncer',
        pt: 'Pulse · Docker, HAProxy, PgBouncer',
      },
    },
    {
      value: '-90%',
      label: {
        en: 'Less manual prep time (10 min down to 1 min)',
        pt: 'Menos tempo manual (de 10 min para 1 min)',
      },
      meta: {
        en: 'Ambev · SAP ERP to Python & SQL',
        pt: 'Ambev · SAP ERP para Python & SQL',
      },
    },
    {
      value: '26.08s',
      label: {
        en: 'Automatic failover with zero rows lost',
        pt: 'Failover automático sem perda de dados',
      },
      meta: {
        en: 'PostgreSQL 16 · Patroni & etcd',
        pt: 'PostgreSQL 16 · Patroni & etcd',
      },
    },
    {
      value: '3 Clouds',
      label: {
        en: 'Hands-on work on AWS, Azure & Google Cloud',
        pt: 'Prática real em AWS, Azure e Google Cloud',
      },
      meta: {
        en: 'Snowflake · ADLS Gen2 · BigQuery',
        pt: 'Snowflake · ADLS Gen2 · BigQuery',
      },
    },
  ],
};

export const HERO_LENSES = {
  hiring: {
    label: { en: 'For Hiring Teams', pt: 'Para Recrutadores' },
    pitch: {
      en: 'Data Engineer working in production with Snowflake, dbt, Airflow, AWS, PostgreSQL, SQL, and Python. I build clean pipelines, catch bad data before dashboards do, and keep databases steady under real load.',
      pt: 'Engenheiro de Dados atuando em produção com Snowflake, dbt, Airflow, AWS, PostgreSQL, SQL e Python. Construo pipelines limpos, barro dados inconsistentes antes do BI e mantenho bancos estáveis sob carga real.',
    },
    primaryCta: { en: 'Browse Case Studies', pt: 'Ver Projetos' },
    primaryHref: '#work',
    secondaryCta: { en: 'Experience & PDFs', pt: 'Experiência & PDFs' },
    secondaryHref: '#experience',
  },
  client: {
    label: { en: 'For Business Clients', pt: 'Para Clientes' },
    pitch: {
      en: 'If your team still loses hours copying spreadsheets, waiting on slow reports, or dealing with numbers that never match, I automate the boring data plumbing so you get fast, dependable answers.',
      pt: 'Se sua equipe ainda perde horas consolidando planilhas, esperando relatórios lentos ou discutindo números que nunca batem, eu automatizo a base de dados para você ter respostas rápidas e confiáveis.',
    },
    primaryCta: { en: 'See How I Can Help', pt: 'Como Posso Ajudar' },
    primaryHref: '#advisory',
    secondaryCta: { en: 'Start a Conversation', pt: 'Conversar sobre um Projeto' },
    secondaryHref: '#contact',
  },
};

export const REFINERY_SCENARIOS: RefineryScenario[] = [
  {
    id: 'sap-logistics',
    index: '01',
    tabLabel: { en: 'SAP Logistics', pt: 'Logística SAP' },
    context: {
      en: 'Ambev (AB InBev) · Supply Chain Reporting',
      pt: 'Ambev (AB InBev) · Relatórios de Supply Chain',
    },
    pipelineStep: {
      en: 'Python + SQL dedupe',
      pt: 'Dedupe Python + SQL',
    },
    before: {
      heading: { en: 'Manual spreadsheets & duplicated totals', pt: 'Planilhas manuais & totais duplicados' },
      summary: {
        en: 'Raw SAP exports arrived with summary rows mixed into transactions, forcing 10-minute manual fixes every cycle.',
        pt: 'Exportações brutas do SAP misturavam linhas de subtotal com registros reais, exigindo 10 min de ajuste manual por ciclo.',
      },
      headers: ['row', 'plant', 'volume', 'issue'],
      rows: [
        ['142', 'SLZ-01', '12,480', 'OK'],
        ['143', 'SLZ-01', '12,480', 'DUP_ROW'],
        ['144', 'TOTAL', '24,960', 'SUM_LEAK'],
        ['145', 'SLZ-02', 'null', 'BAD_KEY'],
      ],
      footnote: {
        en: '10 min manual cleanup per run · unreliable KPIs',
        pt: '10 min de limpeza manual por ciclo · KPIs instáveis',
      },
    },
    after: {
      heading: { en: 'Automated Python + SQL pipeline', pt: 'Pipeline automatizado em Python + SQL' },
      summary: {
        en: 'Scheduled cleaning removes totals and duplicates automatically, feeding Power BI and Looker Studio in 1 minute.',
        pt: 'Rotina automática remove subtotais e duplicatas, alimentando Power BI e Looker Studio em 1 minuto.',
      },
      headers: ['plant_id', 'date', 'net_vol', 'status'],
      rows: [
        ['SLZ-01', '2026-03-14', '12,480', 'VALID'],
        ['SLZ-02', '2026-03-14', '8,910', 'VALID'],
        ['SLZ-03', '2026-03-14', '6,340', 'VALID'],
        ['KPI_SYNC', '08:00 BRT', '27,730', 'LOCKED'],
      ],
      metricValue: '-90% time · 100% accuracy',
      metricLabel: { en: '10 min → 1 min per cycle', pt: '10 min → 1 min por ciclo' },
      footnote: {
        en: 'Single source of truth ready for leadership every morning',
        pt: 'Fonte única da verdade pronta para a gestão toda manhã',
      },
    },
  },
  {
    id: 'retail-ha',
    index: '02',
    tabLabel: { en: '200+ Store DB', pt: 'Banco 200+ Lojas' },
    context: {
      en: 'Pulse — Grupo Mateus · Peak Traffic Reliability',
      pt: 'Pulse — Grupo Mateus · Estabilidade em Picos',
    },
    pipelineStep: {
      en: 'HAProxy + PgBouncer',
      pt: 'HAProxy + PgBouncer',
    },
    before: {
      heading: { en: 'Connection exhaustion during rush hours', pt: 'Esgotamento de conexões nos picos' },
      summary: {
        en: 'Unpooled connections hit database limits during peak checkout traffic, stalling queries and raising timeout errors.',
        pt: 'Conexões sem pooling atingiam o limite nos horários de pico, travando consultas e gerando erros de timeout.',
      },
      headers: ['time', 'conns', 'p95_ms', 'state'],
      rows: [
        ['18:02', '480/500', '1,840', 'SLOW'],
        ['18:04', '500/500', 'timeout', 'ERROR'],
        ['18:05', '500/500', 'timeout', 'ERROR'],
        ['18:07', 'retrying', '2,310', 'DEGRADED'],
      ],
      footnote: {
        en: 'Direct connections saturated Postgres & SQL Server',
        pt: 'Conexões diretas saturavam Postgres e SQL Server',
      },
    },
    after: {
      heading: { en: 'Pooled, tuned & container-backed DB layer', pt: 'Camada com pooling, tuning e containers' },
      summary: {
        en: 'Dockerized HAProxy + PgBouncer pooling and execution-plan tuning absorb traffic spikes smoothly with zero drops.',
        pt: 'HAProxy + PgBouncer em Docker e tuning de planos de execução absorvem picos sem quedas.',
      },
      headers: ['time', 'pool', 'p95_ms', 'uptime'],
      rows: [
        ['18:02', '64 active', '42', '99.99%+'],
        ['18:04', '78 active', '48', '99.99%+'],
        ['18:05', '72 active', '44', '99.99%+'],
        ['18:07', '58 active', '39', '99.99%+'],
      ],
      metricValue: '99.99%+ uptime',
      metricLabel: { en: 'Across 200+ retail stores', pt: 'Em mais de 200 lojas de varejo' },
      footnote: {
        en: 'Hybrid sync to Azure SQL under LGPD governance',
        pt: 'Integração híbrida com Azure SQL sob LGPD',
      },
    },
  },
  {
    id: 'ecommerce-bi',
    index: '03',
    tabLabel: { en: 'E-Commerce BI', pt: 'BI E-Commerce' },
    context: {
      en: 'Modern Data Stack · MongoDB → dbt → Metabase',
      pt: 'Modern Data Stack · MongoDB → dbt → Metabase',
    },
    pipelineStep: {
      en: 'Airflow + dbt + MD5',
      pt: 'Airflow + dbt + MD5',
    },
    before: {
      heading: { en: 'Nested JSON inflating revenue numbers', pt: 'JSON aninhado distorcendo faturamento' },
      summary: {
        en: 'One order holds multiple items inside arrays. Querying it directly duplicates order totals and crashes Airflow memory.',
        pt: 'Um pedido guarda vários itens em arrays. Consultar direto duplica totais e estoura memória do Airflow.',
      },
      headers: ['order', 'items[]', 'total', 'risk'],
      rows: [
        ['#9081', '[skuA, skuB]', '$420.00', 'FAN_OUT'],
        ['#9081', 'join ×2', '$840.00', 'WRONG'],
        ['#9082', '{null}', 'err', 'BROKEN'],
        ['xcom', '48 MB', 'oom', 'CRASH'],
      ],
      footnote: {
        en: 'Dashboards showed conflicting totals across teams',
        pt: 'Dashboards exibiam totais conflitantes entre áreas',
      },
    },
    after: {
      heading: { en: 'Star Schema & automated quality gates', pt: 'Star Schema & gates automáticos de qualidade' },
      summary: {
        en: 'Atomic Python loading, dbt unnesting with MD5 keys, and Airflow tests block bad data before Metabase updates.',
        pt: 'Carga atômica em Python, dbt com chaves MD5 e testes no Airflow barram falhas antes do Metabase.',
      },
      headers: ['item_key', 'order', 'net_rev', 'qa_test'],
      rows: [
        ['a91f..2c', '#9081', '$260.00', 'PASS'],
        ['f40d..8e', '#9081', '$160.00', 'PASS'],
        ['3b12..9a', '#9082', '$195.00', 'PASS'],
        ['mart_rev', 'daily', '$615.00', 'MATCH'],
      ],
      metricValue: 'Zero XCom bloat',
      metricLabel: { en: 'Verified grain & exact revenue', pt: 'Granularidade exata & receita fiel' },
      footnote: {
        en: 'Reproducible locally in one Docker command',
        pt: 'Reproduzível localmente com um comando Docker',
      },
    },
  },
];

export const UI_COPY = {
  skipToContent: { en: 'Skip to main content', pt: 'Pular para o conteúdo principal' },
  nav: {
    work: { en: 'Work', pt: 'Projetos' },
    advisory: { en: 'How I Help', pt: 'Serviços' },
    experience: { en: 'Experience', pt: 'Trajetória' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  sections: {
    workNum: '01',
    workTitle: { en: 'Selected Work', pt: 'Projetos Selecionados' },
    workSubtitle: {
      en: 'Two featured builds up front, followed by the full index of six projects. Open any row for either a plain-language summary or the engineering blueprint.',
      pt: 'Dois destaques principais em formato editorial, seguidos pelo índice completo com seis projetos. Abra qualquer item para ler o resumo direto ou a arquitetura técnica.',
    },
    indexLabel: { en: 'Project Index (06)', pt: 'Índice de Projetos (06)' },
    advisoryNum: '02',
    advisoryTitle: { en: 'Consulting & Practical Help', pt: 'Consultoria & Projetos Sob Demanda' },
    advisorySubtitle: {
      en: 'Available for focused technical reviews, pipeline builds, and selected freelance work — scoped clearly so there are no surprises and your team stays in control.',
      pt: 'Disponível para diagnósticos técnicos pontuais, automação de pipelines e projetos selecionados — com escopo claro, previsibilidade e autonomia para sua equipe.',
    },
    processTitle: { en: 'A simple 3-step working process', pt: 'Como funciona em 3 etapas simples' },
    expNum: '03',
    expTitle: { en: 'Experience & Education', pt: 'Experiência & Formação' },
    expSubtitle: {
      en: 'Production roles across international data consulting, high-traffic retail databases, and global supply chain analytics.',
      pt: 'Atuação em consultoria internacional de dados, bancos de alto tráfego no varejo e logística industrial.',
    },
    toolsNum: '04',
    toolsTitle: { en: 'Tools, Evidence & Side Work', pt: 'Ferramentas, Provas & Extras' },
    toolsSubtitle: {
      en: 'Every core skill below links back to real work or a public repo. No fake percentages, no orphan buzzwords.',
      pt: 'Cada ferramenta principal abaixo está ligada a experiência real ou repositório público. Sem percentuais inventados nem siglas soltas.',
    },
    moreTitle: { en: 'Additional Public Work', pt: 'Outros Trabalhos Públicos' },
    contactNum: '05',
    contactTitle: {
      en: "Let's talk through what you're building.",
      pt: 'Vamos conversar sobre o que você precisa construir.',
    },
    contactSubtitle: {
      en: 'Whether you are hiring for a Data / Analytics Engineer role or looking to clean up an existing data setup, send a quick note. I work in English and Portuguese (UTC-3, US & EU overlap) and reply within 24 hours.',
      pt: 'Seja para uma vaga de Engenharia de Dados / Analytics ou para organizar a base de dados do seu negócio, mande uma mensagem curta. Trabalho em português e inglês (UTC-3, fuso compatível com EUA e Europa) e respondo em até 24h.',
    },
  },
  filters: {
    all: { en: 'All', pt: 'Todos' },
    mds: { en: 'Pipelines & BI', pt: 'Pipelines & BI' },
    ha: { en: 'Databases & Uptime', pt: 'Bancos & Uptime' },
    cloud: { en: 'Cloud & IaC', pt: 'Cloud & IaC' },
    fullstack: { en: 'Live App & CI/CD', pt: 'App Live & CI/CD' },
  },
  buttons: {
    openCase: { en: 'Read Case', pt: 'Abrir Case' },
    viewRepo: { en: 'Code', pt: 'Código' },
    liveDemo: { en: 'Live Demo', pt: 'Ver ao Vivo' },
    pdfBrief: { en: '1-Page PDF', pt: 'PDF Resumo' },
    copyEmail: { en: 'Copy Email', pt: 'Copiar E-mail' },
    sendEmail: { en: 'Send an Email', pt: 'Enviar E-mail' },
    scopeCta: { en: 'Talk about this', pt: 'Conversar sobre isso' },
    close: { en: 'Close', pt: 'Fechar' },
    rawTab: { en: 'Before · Raw Mess', pt: 'Antes · Sem Tratamento' },
    cleanTab: { en: 'After · Engineered', pt: 'Depois · Estruturado' },
    runPipeline: { en: 'Run pipeline →', pt: 'Rodar pipeline →' },
    inspectRaw: { en: 'Compare raw input', pt: 'Ver dado bruto' },
    railRaw: { en: 'Raw', pt: 'Bruto' },
    railClean: { en: 'Engineered', pt: 'Estruturado' },
    runNow: { en: 'Run now →', pt: 'Rodar agora →' },
    inspectRawShort: { en: 'Inspect raw', pt: 'Ver bruto' },
    pauseDemo: { en: 'Pause pipeline demo', pt: 'Pausar demonstração do pipeline' },
    playDemo: { en: 'Play pipeline demo', pt: 'Reproduzir demonstração do pipeline' },
  },
  dialog: {
    summaryTab: { en: 'Plain-Language Summary', pt: 'Visão Geral' },
    techTab: { en: 'Technical Blueprint', pt: 'Arquitetura Técnica' },
    whatWentWrong: { en: 'The problem', pt: 'Qual era o problema' },
    whatChanged: { en: 'What this solves', pt: 'O que resolveu na prática' },
    results: { en: 'Verified outcomes', pt: 'Resultados comprovados' },
    constraints: { en: 'Constraints & goals', pt: 'Restrições e requisitos' },
    architecture: { en: 'Data flow & system stages', pt: 'Fluxo de dados e etapas' },
    decisions: { en: 'Key engineering trade-offs (ADRs)', pt: 'Decisões técnicas e trade-offs' },
    repro: { en: 'Reproducibility', pt: 'Como reproduzir' },
  },
};

export const FLAGSHIP_CASES: ProjectCase[] = [
  {
    id: 'ecommerce-mds',
    index: '01',
    repo: 'mds-mongodb-dbt-project',
    featured: true,
    category: 'mds',
    categoryLabel: { en: 'Pipelines & BI · ELT', pt: 'Pipelines & BI · ELT' },
    title: {
      en: 'E-Commerce Modern Data Stack',
      pt: 'E-Commerce Modern Data Stack',
    },
    plainTitle: {
      en: 'Clean sales & revenue dashboards from messy online orders',
      pt: 'Números confiáveis de vendas a partir de pedidos complexos',
    },
    plainSummary: {
      en: 'Online stores store each order as nested data with many items inside. This pipeline unpacks orders cleanly, runs automatic checks for mistakes, and publishes accurate revenue metrics to Metabase.',
      pt: 'Lojas online salvam cada pedido com vários itens agrupados. Este pipeline organiza tudo automaticamente, barra inconsistências e entrega receita confiável no Metabase.',
    },
    businessOutcome: {
      en: 'Eliminates double-counted sales totals and broken dashboards caused by upstream schema errors.',
      pt: 'Elimina vendas duplicadas e painéis quebrados causados por erros na origem.',
    },
    headlineMetric: 'Zero XCom bloat',
    headlineMetricLabel: {
      en: 'Exact item-level grain + automated dbt gates',
      pt: 'Granularidade exata por item + testes dbt',
    },
    role: { en: 'Data Engineer & Architect', pt: 'Engenheiro de Dados & Arquiteto' },
    year: '2026',
    stack: ['Python', 'MongoDB', 'PostgreSQL', 'Apache Airflow (Cosmos)', 'dbt Core', 'Metabase', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/mds-mongodb-dbt-project',
    pdfCard: '/cards/01-ecommerce-modern-data-stack.pdf',
    previewKey: 'ecommerce',
    previewCaption: {
      en: 'Metabase output · 800,916.62 net revenue across 656 modeled orders by city',
      pt: 'Dashboard Metabase · 800,9 mil de receita líquida sobre 656 pedidos modelados por cidade',
    },
    stages: [
      { label: '01 · Source', tech: 'MongoDB', detail: { en: 'Nested JSON orders', pt: 'Pedidos JSON' } },
      { label: '02 · Raw', tech: 'Python + PG', detail: { en: 'execute_values batch', pt: 'Lotes em Python' } },
      { label: '03 · Clean', tech: 'dbt Silver', detail: { en: 'Unnest + MD5 keys', pt: 'Chaves MD5' } },
      { label: '04 · Marts', tech: 'Star Schema', detail: { en: 'Revenue & AOV', pt: 'Receita & ticket' } },
      { label: '05 · Check', tech: 'Cosmos + BI', detail: { en: 'Tests & Metabase', pt: 'Testes & BI' } },
    ],
    problem: {
      en: 'Orders live as deeply nested MongoDB JSON documents (one order containing variable item arrays). Direct reporting causes slow queries and silent double-counting, while naive Airflow data passing crashes metadata memory (XCom Bloat).',
      pt: 'Os pedidos chegam como documentos JSON aninhados no MongoDB. Consultar direto gera lentidão e contagem duplicada, enquanto passar payloads grandes entre tasks do Airflow estoura memória (XCom Bloat).',
    },
    constraints: {
      en: 'Keep item-level keys deterministic across reruns, stop BI refreshes immediately if any contract check fails, and run locally inside Docker via Astro CLI.',
      pt: 'Garantir chaves determinísticas por item entre reexecuções, interromper a atualização do BI em qualquer falha de teste e rodar localmente em Docker via Astro CLI.',
    },
    decisions: [
      {
        title: { en: 'Atomic Python loading with execute_values', pt: 'Carga atômica em Python com execute_values' },
        detail: {
          en: 'Kept extraction and Bronze loading inside one atomic task writing in bulk batches rather than serializing rows through Airflow XComs.',
          pt: 'Centralizei extração e carga Bronze em uma única task gravando em lotes, sem serializar dados pesados no XCom do Airflow.',
        },
      },
      {
        title: { en: 'WITH ORDINALITY + deterministic MD5 keys', pt: 'WITH ORDINALITY + chaves MD5 determinísticas' },
        detail: {
          en: 'Flattened nested item arrays inside dbt Silver while preserving element order, preventing grain drift on incremental or repeated runs.',
          pt: 'Achatamento dos arrays JSON na camada Silver preservando a posição do item e evitando duplicação em reprocessamentos.',
        },
      },
      {
        title: { en: 'Astronomer Cosmos DAG gating', pt: 'Gating nativo com Astronomer Cosmos' },
        detail: {
          en: 'Turned dbt models and schema.yml tests into native Airflow tasks so any data quality failure blocks Gold tables before Metabase updates.',
          pt: 'Modelos e testes schema.yml viram tasks nativas no Airflow: se um teste falhar, a camada Gold não é publicada.',
        },
      },
    ],
    results: [
      {
        en: 'Accurate Gross/Net Revenue, Average Order Value, and regional breakdowns in Metabase with zero aggregation mismatches.',
        pt: 'Receita Bruta/Líquida, Ticket Médio e recortes regionais exatos no Metabase, sem anomalias de agregação.',
      },
      {
        en: 'Strict Silver and Gold schema isolation via custom dbt macros and automated contract checks on every run.',
        pt: 'Isolamento claro entre schemas Silver e Gold via macros dbt customizadas e validação automática em toda execução.',
      },
    ],
    reproducibility: {
      en: 'Docker & Astro CLI setup, .env.example, seeded MongoDB generator, dbt test suite, and dashboard screenshot.',
      pt: 'Setup completo em Docker e Astro CLI, .env.example, gerador MongoDB, testes dbt e captura do dashboard.',
    },
  },
  {
    id: 'postgres-ha-chaos',
    index: '02',
    repo: 'postgres-ha-auto-failover-lab',
    featured: true,
    category: 'ha',
    categoryLabel: { en: 'Databases & Uptime · SRE', pt: 'Bancos & Uptime · SRE' },
    title: {
      en: 'PostgreSQL 16 HA & Chaos Lab',
      pt: 'PostgreSQL 16 Alta Disponibilidade',
    },
    plainTitle: {
      en: 'A database cluster that heals itself when a server crashes',
      pt: 'Um banco de dados que se recupera sozinho se o servidor cair',
    },
    plainSummary: {
      en: 'If your main database server dies mid-sale, downtime costs money and manual recovery risks losing orders. This 3-node cluster detects failure, promotes a healthy backup in 26 seconds, and drops zero transactions.',
      pt: 'Se o servidor principal cai no meio de uma venda, o tempo parado custa caro. Este cluster de 3 nós detecta a queda, elege um substituto em 26 segundos e não perde nenhuma transação.',
    },
    businessOutcome: {
      en: 'Proves continuous availability under real crash tests instead of relying on unverified backup plans.',
      pt: 'Comprova continuidade real sob testes de queda forçada em vez de depender só da teoria.',
    },
    headlineMetric: 'RPO = 0 · 26.08s',
    headlineMetricLabel: {
      en: 'Zero rows lost during live leader kill',
      pt: 'Zero perda de linhas em queda real',
    },
    role: { en: 'Database & Reliability Engineer', pt: 'Engenheiro de Bancos & Confiabilidade' },
    year: '2026',
    stack: ['PostgreSQL 16', 'Patroni', 'etcd (Raft)', 'HAProxy', 'Docker Compose', 'Python'],
    githubUrl: 'https://github.com/KevenGustavo/postgres-ha-auto-failover-lab',
    pdfCard: '/cards/02-postgresql-ha-chaos-lab.pdf',
    stages: [
      { label: '01 · Load', tech: 'Python SRE', detail: { en: 'Writes + docker kill', pt: 'Escritas + kill' } },
      { label: '02 · Route', tech: 'HAProxy L4/L7', detail: { en: 'HTTP health check', pt: 'Health check HTTP' } },
      { label: '03 · Vote', tech: '3-Node etcd', detail: { en: 'Raft quorum (2/3)', pt: 'Quórum Raft (2/3)' } },
      { label: '04 · Elect', tech: 'Patroni', detail: { en: 'Fencing & promote', pt: 'Eleição & fencing' } },
      { label: '05 · Rejoin', tech: 'PostgreSQL 16', detail: { en: 'pg_rewind recovery', pt: 'Reconciliação WAL' } },
    ],
    problem: {
      en: 'Single-node databases create a single point of failure, while poorly designed 2-node failovers risk split-brain corruption or silent transaction loss during crashes.',
      pt: 'Bancos com um único nó criam ponto único de falha; clusters mal desenhados de 2 nós correm risco de split-brain ou perda silenciosa de transações.',
    },
    constraints: {
      en: 'Preserve every committed row (RPO = 0), avoid split-brain via strict CP consensus, and reintegrate the recovered server automatically with no manual rebuild.',
      pt: 'Preservar 100% das linhas confirmadas (RPO = 0), impedir split-brain via consenso CP e reintegrar o nó recuperado sem reconstrução manual.',
    },
    decisions: [
      {
        title: { en: '3-node Raft quorum instead of 2 nodes', pt: 'Quórum Raft com 3 nós em vez de 2' },
        detail: {
          en: 'With 2 nodes, losing one stops writes. With 3 etcd + PostgreSQL nodes (N/2 + 1 = 2), losing a full host keeps majority quorum alive and promotes a safe new leader.',
          pt: 'Com 2 nós, perder um trava escritas. Com 3 nós (quórum 2/3), perder um host inteiro mantém maioria e promove o novo líder com segurança.',
        },
      },
      {
        title: { en: 'HAProxy TCP routing + Patroni REST checks', pt: 'Roteamento TCP no HAProxy + checks REST do Patroni' },
        detail: {
          en: 'Decoupled client routing from election logic so write traffic moves immediately to the new primary once Patroni flips the health endpoint.',
          pt: 'Desacopla o tráfego da eleição: o HAProxy redireciona escritas imediatamente quando o endpoint de saúde do Patroni muda.',
        },
      },
      {
        title: { en: 'Automated WAL rejoin with pg_rewind', pt: 'Reentrada automática com pg_rewind' },
        detail: {
          en: 'When the killed node comes back online, Patroni reconciles timeline divergence via pg_rewind and turns it into a clean streaming replica.',
          pt: 'Quando o nó antigo volta, o Patroni reconcilia divergências de WAL via pg_rewind e o reintegra como réplica.',
        },
      },
    ],
    results: [
      {
        en: 'Multithreaded Python chaos suite verified RPO = 0 (zero committed transactions lost) while killing the live primary.',
        pt: 'Suíte multithread em Python comprovou RPO = 0 (zero transações perdidas) derrubando o primário ao vivo.',
      },
      {
        en: 'Deterministic end-to-end recovery measured at 26.08 seconds with zero human intervention.',
        pt: 'Recuperação medida em 26,08 segundos de ponta a ponta sem intervenção humana.',
      },
    ],
    reproducibility: {
      en: 'One docker compose up launches the 3-node cluster, HAProxy router, and Python chaos acceptance test scripts.',
      pt: 'Um único docker compose up sobe os 3 nós, HAProxy e os scripts Python de validação de caos.',
    },
  },
  {
    id: 'sql-medallion-dw',
    index: '03',
    repo: 'data-warehouse-project',
    category: 'mds',
    categoryLabel: { en: 'Data Warehousing · Kimball', pt: 'Data Warehouse · Kimball' },
    title: {
      en: 'SQL Server Medallion Data Warehouse',
      pt: 'Data Warehouse Medallion (SQL Server)',
    },
    plainTitle: {
      en: 'Unified CRM & ERP reporting with full historical accuracy',
      pt: 'CRM e ERP unidos em uma única base com histórico completo',
    },
    plainSummary: {
      en: 'Brings separate sales and operations files together into one clean reporting structure, tracks customer changes over time, and prevents bad joins from multiplying numbers.',
      pt: 'Reúne arquivos separados de vendas e operação em uma base limpa, acompanha mudanças históricas de clientes e impede multiplicação indevida de linhas.',
    },
    businessOutcome: {
      en: '100% referential integrity across sales, customers, and products for trustworthy executive reporting.',
      pt: '100% de integridade referencial entre vendas, clientes e produtos.',
    },
    headlineMetric: '100% integrity',
    headlineMetricLabel: {
      en: 'SCD Type 2 history & zero fan-outs',
      pt: 'Histórico SCD2 & zero fan-outs',
    },
    role: { en: 'Data Warehouse Developer', pt: 'Desenvolvedor de Data Warehouse' },
    year: '2026',
    stack: ['SQL Server 2022', 'T-SQL', 'Python (pyodbc)', 'Kimball Star Schema', 'SCD Type 2', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/data-warehouse-project',
    pdfCard: '/cards/03-sql-server-medallion-dw.pdf',
    stages: [
      { label: '01 · Input', tech: 'CRM + ERP', detail: { en: 'Raw CSV feeds', pt: 'CSVs brutos' } },
      { label: '02 · Bronze', tech: 'BULK INSERT', detail: { en: 'Immutable staging', pt: 'Staging imutável' } },
      { label: '03 · Silver', tech: 'T-SQL Procs', detail: { en: 'Dedup + SCD2', pt: 'Dedup + SCD2' } },
      { label: '04 · Gold', tech: 'Star Schema', detail: { en: 'Facts & dims', pt: 'Fatos & dims' } },
      { label: '05 · QA', tech: 'SQL Checks', detail: { en: 'Zero fan-outs', pt: 'Zero fan-outs' } },
    ],
    problem: {
      en: 'Disconnected CRM and ERP exports mix duplicate keys and changing customer attributes, silently inflating metrics when joined directly.',
      pt: 'Exportações separadas de CRM e ERP têm chaves duplicadas e atributos que mudam no tempo, distorcendo métricas em joins diretos.',
    },
    constraints: {
      en: 'Keep raw data intact for auditing, track historical changes cleanly, and shield BI tools from upstream key changes.',
      pt: 'Manter a camada bruta intacta para auditoria, rastrear mudanças históricas e blindar o BI contra trocas de chave na origem.',
    },
    decisions: [
      {
        title: { en: 'Python orchestrator calling native BULK INSERT', pt: 'Orquestrador Python + BULK INSERT nativo' },
        detail: {
          en: 'Python coordinates Bronze/Silver/Gold execution while SQL Server handles heavy ingestion natively for speed.',
          pt: 'Python coordena a ordem das camadas enquanto o SQL Server faz a carga massiva de forma nativa.',
        },
      },
      {
        title: { en: 'Set-based Window Functions for dedup & SCD Type 2', pt: 'Window Functions para deduplicação & SCD2' },
        detail: {
          en: 'Used ROW_NUMBER() and LEAD() to deduplicate rows and generate valid date ranges without slow row-by-row cursors.',
          pt: 'Uso de ROW_NUMBER() e LEAD() para remover duplicatas e gerar intervalos históricos sem cursores lentos.',
        },
      },
      {
        title: { en: 'Automated SQL integrity checks', pt: 'Testes automáticos de integridade em SQL' },
        detail: {
          en: 'Verified surrogate key uniqueness, 100% lookup matches, and unchanged row counts after every dimension join.',
          pt: 'Validação automática de chaves únicas, lookups completos e contagem estável após cada join.',
        },
      },
    ],
    results: [
      {
        en: '100% referential integrity across fact_sales, dim_customers, and dim_products.',
        pt: '100% de integridade referencial entre fact_sales, dim_customers e dim_products.',
      },
      {
        en: 'Fully containerized SQL Server 2022 environment ready to run via Docker Compose.',
        pt: 'Ambiente SQL Server 2022 totalmente conteinerizado via Docker Compose.',
      },
    ],
    reproducibility: {
      en: 'Docker Compose, DDL/DML scripts, Python runner, sample CRM/ERP files, and SQL QA assertions.',
      pt: 'Docker Compose, scripts DDL/DML, runner Python, dados CRM/ERP de exemplo e testes SQL.',
    },
  },
  {
    id: 'vigitel-platform',
    index: '04',
    repo: 'vigitel-dashboard',
    category: 'fullstack',
    categoryLabel: { en: 'Live App & CI/CD · Capstone', pt: 'App Live & CI/CD · TCC' },
    title: {
      en: 'VIGITEL Public Health Data Platform',
      pt: 'Plataforma Analítica VIGITEL',
    },
    plainTitle: {
      en: 'Fast interactive explorer over 18 years of national health data',
      pt: 'Explorador rápido para 18 anos de dados públicos de saúde',
    },
    plainSummary: {
      en: 'Turns 18 years of Brazilian Ministry of Health survey microdata (2006–2024, 27 capitals) into a live, snappy dashboard backed by a clean database and automated tests.',
      pt: 'Transforma 18 anos de microdados do Ministério da Saúde (2006–2024, 27 capitais) em um painel público rápido, apoiado por banco limpo e testes automáticos.',
    },
    businessOutcome: {
      en: 'Live in production with 5–15ms API responses and 83 automated CI/CD checks guarding every update.',
      pt: 'Em produção ao vivo com API de 5–15ms e 83 testes automáticos protegendo cada atualização.',
    },
    headlineMetric: '5–15ms · Live',
    headlineMetricLabel: {
      en: '83 CI/CD tests · Deployed web app',
      pt: '83 testes CI/CD · App no ar',
    },
    role: { en: 'Creator & Lead Engineer (UFMA Thesis)', pt: 'Autor & Engenheiro (TCC UFMA)' },
    year: '2026',
    stack: ['PostgreSQL 18', 'Python', 'FastAPI', 'Vue 3', 'ECharts', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/KevenGustavo/vigitel-dashboard',
    liveUrl: 'https://vigitel-dashboard.vercel.app',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    previewKey: 'vigitel',
    previewCaption: {
      en: 'Live production app (vigitel-dashboard.vercel.app) · 18-year longitudinal public health explorer',
      pt: 'Aplicação ao vivo (vigitel-dashboard.vercel.app) · série histórica de 18 anos em produção',
    },
    stages: [
      { label: '01 · Data', tech: 'VIGITEL 06–24', detail: { en: '18-year microdata', pt: 'Série 2006–2024' } },
      { label: '02 · Clean', tech: 'PostgreSQL 18', detail: { en: 'Medallion + Star', pt: 'Medallion + Star' } },
      { label: '03 · API', tech: 'Async FastAPI', detail: { en: '5–15ms cached', pt: 'Cache 5–15ms' } },
      { label: '04 · UI', tech: 'Vue 3 + ECharts', detail: { en: '27 capitals live', pt: '27 capitais live' } },
      { label: '05 · CI/CD', tech: 'GH Actions', detail: { en: '83 tests + audit', pt: '83 testes + audit' } },
    ],
    problem: {
      en: 'Across 18 annual editions, survey columns shifted names and special codes (777/888/999) disguised missing answers — skewing averages if not carefully cleaned.',
      pt: 'Em 18 edições anuais, colunas mudaram de formato e códigos sentinela (777/888/999) mascaravam respostas nulas, distorcendo médias.',
    },
    constraints: {
      en: 'Keep interactive filtering instant across 27 capitals while automatically checking regressions and security issues on every push.',
      pt: 'Manter filtros instantâneos nas 27 capitais e rodar testes de regressão e segurança a cada push.',
    },
    decisions: [
      {
        title: { en: 'PostgreSQL 18 Medallion schema sanitizing sentinel codes', pt: 'Camada Medallion no PostgreSQL 18 limpando sentinelas' },
        detail: {
          en: 'Standardized 18 yearly schemas into one Star Schema and neutralized 777/888/999 codes before pre-aggregating chart tables.',
          pt: 'Unificação dos 18 anos em Star Schema e tratamento sistemático de códigos 777/888/999 antes das agregações.',
        },
      },
      {
        title: { en: 'Async FastAPI BFF with HTTP edge caching', pt: 'FastAPI assíncrono com cache HTTP de borda' },
        detail: {
          en: 'Separated analytical queries behind a lightweight cached API, keeping typical response times between 5 and 15ms.',
          pt: 'Consultas isoladas em API leve com cache HTTP, mantendo respostas típicas entre 5 e 15ms.',
        },
      },
      {
        title: { en: 'GitHub Actions CI/CD workflow', pt: 'Esteira CI/CD no GitHub Actions' },
        detail: {
          en: 'Runs 83 automated tests and security audits continuously before deployment.',
          pt: 'Executa 83 testes automáticos e checagens de segurança antes de cada publicação.',
        },
      },
    ],
    results: [
      {
        en: 'Public live dashboard covering 18 years of health indicators across all 27 Brazilian capitals.',
        pt: 'Painel público ao vivo cobrindo 18 anos de indicadores em todas as 27 capitais brasileiras.',
      },
      {
        en: '5–15ms cached API latency verified alongside 83 passing tests in CI.',
        pt: 'Latência de 5–15ms com cache e 83 testes aprovados em integração contínua.',
      },
    ],
    reproducibility: {
      en: 'Live Vercel deployment plus Docker Compose local stack, uv lockfile, SQL migrations, and GitHub Actions YAML.',
      pt: 'Deploy ativo na Vercel, Docker Compose local, uv.lock, migrações SQL e workflow GitHub Actions.',
    },
  },
  {
    id: 'gcp-movielens',
    index: '05',
    repo: 'movie-analytics-pipeline',
    category: 'cloud',
    categoryLabel: { en: 'Cloud & IaC · Google Cloud', pt: 'Cloud & IaC · Google Cloud' },
    title: {
      en: 'GCP MovieLens Analytics Pipeline',
      pt: 'Pipeline MovieLens no Google Cloud',
    },
    plainTitle: {
      en: 'Serverless cloud analytics pipeline built on BigQuery & Airflow',
      pt: 'Pipeline analítico serverless usando BigQuery & Airflow',
    },
    plainSummary: {
      en: 'Lands raw files cheaply in Google Cloud Storage, shapes and validates analytics tables in BigQuery automatically, and powers clean Metabase reports.',
      pt: 'Recebe arquivos brutos com baixo custo no Google Cloud Storage, modela e valida tabelas no BigQuery e entrega painéis no Metabase.',
    },
    businessOutcome: {
      en: 'Clean separation of raw storage and warehouse compute keeps cloud bills predictable.',
      pt: 'Separação clara entre armazenamento bruto e warehouse mantém custos em nuvem previsíveis.',
    },
    headlineMetric: 'GCS → BigQuery',
    headlineMetricLabel: {
      en: 'Airflow-orchestrated cloud ELT',
      pt: 'ELT em nuvem com Airflow',
    },
    role: { en: 'Cloud Data Engineer', pt: 'Engenheiro de Dados Cloud' },
    year: '2026',
    stack: ['Google Cloud (GCS)', 'BigQuery', 'Apache Airflow', 'Python', 'SQL', 'Docker', 'Metabase'],
    githubUrl: 'https://github.com/KevenGustavo/movie-analytics-pipeline',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    previewKey: 'movielens',
    previewCaption: {
      en: 'Metabase on BigQuery · 2,046,124 ratings across 105,071 movies modeled via Airflow',
      pt: 'Metabase sobre BigQuery · 2.046.124 avaliações em 105.071 filmes via Airflow',
    },
    stages: [
      { label: '01 · Extract', tech: 'Airflow', detail: { en: 'Automated ingest', pt: 'Ingestão diária' } },
      { label: '02 · Land', tech: 'Cloud Storage', detail: { en: 'Raw GCS bucket', pt: 'Bucket bruto' } },
      { label: '03 · Model', tech: 'BigQuery', detail: { en: 'Dimensional SQL', pt: 'SQL dimensional' } },
      { label: '04 · Check', tech: 'SQL Gates', detail: { en: 'Integrity tests', pt: 'Testes de qualidade' } },
      { label: '05 · Serve', tech: 'Metabase', detail: { en: 'Clean reports', pt: 'Relatórios' } },
    ],
    problem: {
      en: 'Analysts shouldn’t query raw files directly — doing so wastes compute budget and risks inconsistent metrics.',
      pt: 'Analistas não deveriam consultar arquivos brutos direto: desperdiça custo de nuvem e gera métricas inconsistentes.',
    },
    constraints: {
      en: 'Decouple raw object storage (GCS) from serverless analytics (BigQuery) with reproducible Astro CLI orchestration.',
      pt: 'Separar armazenamento bruto (GCS) do warehouse serverless (BigQuery) com Airflow reproduzível via Astro CLI.',
    },
    decisions: [
      {
        title: { en: 'ELT pushdown into BigQuery', pt: 'Transformações direto no BigQuery (ELT)' },
        detail: {
          en: 'Avoided heavy Python memory transformations by letting BigQuery’s SQL engine run dimensional modeling directly.',
          pt: 'Evitei processamento pesado em memória deixando o motor SQL do BigQuery executar a modelagem dimensional.',
        },
      },
      {
        title: { en: 'Quality checks inside Airflow DAGs', pt: 'Testes acoplados às DAGs do Airflow' },
        detail: {
          en: 'Validated schema and key integrity automatically before exposing analytics tables to Metabase.',
          pt: 'Validação automática de schema e chaves antes de liberar as tabelas ao Metabase.',
        },
      },
    ],
    results: [
      {
        en: 'End-to-end Google Cloud reference pipeline complementing hands-on AWS/Snowflake and Azure work.',
        pt: 'Pipeline completo em Google Cloud somando prática multi-cloud com AWS/Snowflake e Azure.',
      },
      {
        en: 'Interactive Metabase dashboard fed strictly by tested BigQuery tables.',
        pt: 'Painel interativo no Metabase alimentado apenas por tabelas validadas no BigQuery.',
      },
    ],
    reproducibility: {
      en: 'Containerized Astro CLI Airflow setup, modular DAGs, SQL models, and Metabase dashboard guide.',
      pt: 'Airflow conteinerizado via Astro CLI, DAGs modulares, SQL e guia do dashboard Metabase.',
    },
  },
  {
    id: 'oceanix-azure-iac',
    index: '06',
    repo: 'oceanix-data-plataform',
    category: 'cloud',
    categoryLabel: { en: 'Cloud & IaC · Azure + Terraform', pt: 'Cloud & IaC · Azure + Terraform' },
    title: {
      en: 'Oceanix Azure Data Platform',
      pt: 'Plataforma Oceanix (Azure + Terraform)',
    },
    plainTitle: {
      en: 'Repeatable cloud data lake that links vessel delays with sea weather',
      pt: 'Data lake reproduzível cruzando atrasos de navios e clima marítimo',
    },
    plainSummary: {
      en: 'Built entirely as code with Terraform on Microsoft Azure, this platform combines live maritime and weather feeds and only runs the final report once both sources finish arriving.',
      pt: 'Construída 100% como código via Terraform no Azure, esta plataforma une dados marítimos e climáticos e só gera a visão final quando ambas as fontes chegam.',
    },
    businessOutcome: {
      en: 'Zero manual cloud clicking (“ClickOps”) and reliable cross-source timing between independent APIs.',
      pt: 'Zero configuração manual na nuvem e sincronização segura entre APIs independentes.',
    },
    headlineMetric: '100% Terraform',
    headlineMetricLabel: {
      en: 'ADLS Gen2 + Airflow 3 Assets + PySpark',
      pt: 'ADLS Gen2 + Airflow 3 Assets + PySpark',
    },
    role: { en: 'Cloud Data & Platform Engineer', pt: 'Engenheiro de Dados & Plataforma' },
    year: '2026',
    stack: ['Azure ADLS Gen2', 'Terraform', 'Airflow 3 Assets', 'PySpark', 'Python', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/oceanix-data-plataform',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    stages: [
      { label: '01 · IaC', tech: 'Terraform', detail: { en: 'RG + ADLS Gen2', pt: 'Infra em código' } },
      { label: '02 · APIs', tech: 'GFW + Weather', detail: { en: 'Ships & tides', pt: 'Navios & marés' } },
      { label: '03 · Silver', tech: 'PySpark', detail: { en: 'Parquet partitions', pt: 'Parquet particionado' } },
      { label: '04 · Trigger', tech: 'Airflow Assets', detail: { en: 'Event-driven', pt: 'Orientado a dados' } },
      { label: '05 · Gold', tech: 'Delay Join', detail: { en: 'Itaqui insights', pt: 'Porto do Itaqui' } },
    ],
    problem: {
      en: 'Joining vessel activity near Porto do Itaqui with hourly marine weather fails when one API arrives late under rigid clock-based schedules.',
      pt: 'Cruzar movimentação de navios no Porto do Itaqui com clima horário quebra quando uma API atrasa em agendamentos rígidos por horário.',
    },
    constraints: {
      en: 'Provision Azure Bronze/Silver/Gold storage purely via code and decouple independent ingestion jobs cleanly.',
      pt: 'Provisionar as camadas Bronze/Silver/Gold no Azure apenas via código e desacoplar ingestões independentes.',
    },
    decisions: [
      {
        title: { en: '100% Terraform HCL provisioning (ADLS Gen2 HNS)', pt: 'Provisionamento 100% via Terraform (ADLS Gen2)' },
        detail: {
          en: 'Declared Resource Group, ADLS Gen2 with Hierarchical Namespace, and all three Medallion filesystems in versioned HCL.',
          pt: 'Resource Group, ADLS Gen2 (HNS) e containers Medallion declarados integralmente em código Terraform.',
        },
      },
      {
        title: { en: 'Airflow 3 data-aware Asset triggers', pt: 'Disparo orientado a Assets no Airflow 3' },
        detail: {
          en: 'Gold enrichment waits for silver_gfw_asset and silver_weather_asset automatically rather than guessing cron delays.',
          pt: 'A camada Gold aguarda automaticamente os dois Assets Silver em vez de chutar horários no cron.',
        },
      },
      {
        title: { en: 'Hive-partitioned Parquet & reusable Azure I/O', pt: 'Parquet particionado & classes Azure reutilizáveis' },
        detail: {
          en: 'Organized output as year=/month=/day= Parquet using shared ADLSExtractor and ADLSLoader modules.',
          pt: 'Saída particionada em year=/month=/day= com módulos compartilhados ADLSExtractor e ADLSLoader.',
        },
      },
    ],
    results: [
      {
        en: 'Reproducible Azure data lake foundation documented end-to-end with Mermaid architecture diagrams and Terraform code.',
        pt: 'Fundação reproduzível de data lake no Azure documentada com diagrama Mermaid e código Terraform.',
      },
      {
        en: 'Enriched Gold dataset correlating port vessel delays with marine weather conditions near Porto do Itaqui.',
        pt: 'Dataset Gold cruzando atrasos de embarcações e condições climáticas no Porto do Itaqui.',
      },
    ],
    reproducibility: {
      en: 'Terraform modules (terraform/), Dockerized Airflow 3 DAGs (airflow/), and modular PySpark scripts (src/).',
      pt: 'Módulos Terraform (terraform/), DAGs Airflow 3 (airflow/) e scripts PySpark modulares (src/).',
    },
  },
];

export const CONSULTING_OFFERS: ConsultingOffer[] = [
  {
    id: 'audit',
    index: '01',
    tag: { en: 'Diagnostic · Short Engagement', pt: 'Diagnóstico · Escopo Curto' },
    title: {
      en: 'Fix slow queries & trim cloud waste',
      pt: 'Destravar consultas lentas e reduzir custo na nuvem',
    },
    outcome: {
      en: 'A practical review of your database, dbt models, or Snowflake setup so you know exactly what is slowing reports down or quietly burning compute budget.',
      pt: 'Uma revisão direta do seu banco, modelos dbt ou Snowflake para mostrar o que está travando seus relatórios ou desperdiçando crédito em nuvem.',
    },
    deliverables: [
      {
        en: 'Query execution-plan & index check (PostgreSQL, SQL Server, or Snowflake)',
        pt: 'Revisão de planos de execução e índices (PostgreSQL, SQL Server ou Snowflake)',
      },
      {
        en: 'Data quality gaps & dbt incremental modeling review',
        pt: 'Mapeamento de falhas de qualidade e estrutura incremental no dbt',
      },
      {
        en: 'Clear, prioritized fix list your team can act on right away',
        pt: 'Plano de ação priorizado para o time aplicar sem complicação',
      },
    ],
    proofLink: {
      label: { en: 'Related: SQL Server DW case', pt: 'Ver: Data Warehouse SQL Server' },
      caseId: 'sql-medallion-dw',
    },
    mailtoSubject: {
      en: 'Database / Data Stack Review — Quick Question',
      pt: 'Revisão de Banco / Dados — Conversa Inicial',
    },
  },
  {
    id: 'pipelines',
    index: '02',
    tag: { en: 'Build · Fixed Scope', pt: 'Projeto · Escopo Fechado' },
    title: {
      en: 'Automate manual reports & build clean pipelines',
      pt: 'Automatizar planilhas e construir pipelines confiáveis',
    },
    outcome: {
      en: 'Replace fragile CSV exports and copy-paste routines with tested pipelines that refresh dashboards automatically every morning.',
      pt: 'Troque exportações manuais e retrabalho em planilhas por pipelines automáticos e testados que mantêm seus painéis sempre corretos.',
    },
    deliverables: [
      {
        en: 'Automated ingestion from APIs, ERPs, or databases into Postgres, BigQuery, or Snowflake',
        pt: 'Ingestão automática de APIs, ERPs ou bancos para Postgres, BigQuery ou Snowflake',
      },
      {
        en: 'Clean business-ready tables (dbt / SQL) with automatic error checks',
        pt: 'Tabelas limpas para negócio (dbt / SQL) com checagem automática de erros',
      },
      {
        en: 'Dockerized setup, scheduling (Airflow), and plain handover docs',
        pt: 'Ambiente em Docker, agendamento (Airflow) e documentação clara',
      },
    ],
    proofLink: {
      label: { en: 'Related: E-Commerce pipeline', pt: 'Ver: Pipeline E-Commerce' },
      caseId: 'ecommerce-mds',
    },
    mailtoSubject: {
      en: 'Pipeline Automation Project — Scoping',
      pt: 'Automação de Pipeline / Relatórios — Escopo',
    },
  },
  {
    id: 'reliability',
    index: '03',
    tag: { en: 'Reliability & BI', pt: 'Estabilidade & BI' },
    title: {
      en: 'Keep databases steady under real traffic',
      pt: 'Manter bancos rápidos e estáveis sob alto volume',
    },
    outcome: {
      en: 'Prevent peak-hour timeouts with proper connection pooling, containerization, and clean dashboards connected to dependable numbers.',
      pt: 'Evite quedas nos horários de pico com connection pooling, containerização e painéis executivos ligados a dados consistentes.',
    },
    deliverables: [
      {
        en: 'Dockerized connection pooling & failover setup (HAProxy, PgBouncer, Patroni)',
        pt: 'Connection pooling em Docker e alta disponibilidade (HAProxy, PgBouncer, Patroni)',
      },
      {
        en: 'Automated database maintenance, health checks & Python workflows',
        pt: 'Rotinas automáticas de manutenção, monitoramento e scripts em Python',
      },
      {
        en: 'Executive dashboards in Power BI, Looker Studio, or Metabase',
        pt: 'Dashboards gerenciais no Power BI, Looker Studio ou Metabase',
      },
    ],
    proofLink: {
      label: { en: 'Related: PostgreSQL HA lab', pt: 'Ver: Lab PostgreSQL HA' },
      caseId: 'postgres-ha-chaos',
    },
    mailtoSubject: {
      en: 'Database Stability / BI Project',
      pt: 'Estabilidade de Banco / Projeto de BI',
    },
  },
];

export const CONSULTING_PROCESS = [
  {
    step: '01',
    title: { en: 'Quick scoping call', pt: 'Diagnóstico rápido' },
    detail: {
      en: 'We walk through your data sources, bottlenecks, and goals. Read-only inspection first, clear milestones before writing code.',
      pt: 'Mapeamos suas fontes, gargalos e objetivo. Análise inicial sem mexer em produção e escopo definido antes do código.',
    },
  },
  {
    step: '02',
    title: { en: 'Isolated build & checks', pt: 'Construção isolada & testes' },
    detail: {
      en: 'Everything is built in versioned staging with Docker, Git, and automated data checks — with concise weekly updates.',
      pt: 'Tudo é construído em ambiente isolado com Docker, Git e testes automáticos — com atualizações objetivas toda semana.',
    },
  },
  {
    step: '03',
    title: { en: 'Clean handover', pt: 'Entrega com autonomia' },
    detail: {
      en: 'Safe rollout with diagrams, runbooks, and clear documentation so your team owns and maintains it easily.',
      pt: 'Implantação segura com diagramas e documentação simples para sua equipe operar sem depender de ninguém.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bomzai',
    company: 'Bomzai',
    companyContext: {
      en: 'International French Data, Cloud & AI Consultancy',
      pt: 'Consultoria internacional francesa de Dados, Cloud e IA',
    },
    role: { en: 'Data Engineer', pt: 'Engenheiro de Dados' },
    period: { en: 'Sep 2026 – Present', pt: 'Set 2026 – Atual' },
    location: 'São Luís, MA',
    // Strict production stack — NEVER add Databricks / PySpark / Delta Lake here.
    stack: ['Snowflake', 'dbt Core', 'AWS', 'PostgreSQL', 'Apache Airflow', 'VTOM', 'GitLab CI', 'Claude Code', 'SQL', 'FinOps'],
    bullets: [
      {
        en: 'Built and deployed modular ELT pipelines in Snowflake on AWS, bringing transactional PostgreSQL data into governed analytics marts.',
        pt: 'Desenvolvi e implantei pipelines ELT modulares no Snowflake sobre AWS, levando dados transacionais de PostgreSQL para data marts governados.',
      },
      {
        en: 'Authored dbt and SQL transformation layers (Medallion, incremental models, SCD Type 2) with automated Data Quality tests that cut schema mismatches in production.',
        pt: 'Construí camadas de transformação em dbt e SQL (Medallion, modelos incrementais e SCD Type 2) com testes automáticos de Data Quality, reduzindo divergências de schema.',
      },
      {
        en: 'Scheduled batch workflows with Apache Airflow and VTOM under strict SLAs, and tuned Snowflake warehouses and clustering keys (FinOps) to lower compute cost and query time.',
        pt: 'Orquestrei rotinas em lote com Apache Airflow e VTOM sob SLAs e otimizei warehouses e clustering keys no Snowflake (FinOps) para reduzir custo e latência.',
      },
      {
        en: 'Standardized end-to-end Data Lineage, documentation, and GitLab CI checks while using Claude Code to speed up model refactoring and testing.',
        pt: 'Padronizei Data Lineage, documentação e esteiras no GitLab CI, usando Claude Code para acelerar refatorações e testes automatizados.',
      },
    ],
  },
  {
    id: 'pulse',
    company: 'Pulse — Grupo Mateus',
    companyContext: {
      en: "Technology hub of a 200+ store retail ecosystem",
      pt: 'Hub de tecnologia de um ecossistema com 200+ lojas',
    },
    role: { en: 'Database Analyst', pt: 'Analista de Banco de Dados' },
    period: { en: 'May 2026 – Aug 2026', pt: 'Mai 2026 – Ago 2026' },
    location: 'São Luís, MA',
    stack: ['PostgreSQL', 'SQL Server', 'T-SQL', 'Docker', 'HAProxy', 'PgBouncer', 'Azure SQL', 'LGPD'],
    bullets: [
      {
        en: 'Deployed containerized connection pooling (Docker, HAProxy, PgBouncer) serving 200+ retail stores — holding 99.99%+ uptime and eliminating peak-hour connection exhaustion.',
        pt: 'Implantei connection pooling conteinerizado (Docker, HAProxy e PgBouncer) para mais de 200 lojas — sustentando 99,99%+ de uptime sem esgotamento em picos.',
      },
      {
        en: 'Tuned complex execution plans across PostgreSQL and SQL Server to clear I/O bottlenecks, and automated T-SQL maintenance and health-check jobs.',
        pt: 'Otimizei planos de execução complexos no PostgreSQL e SQL Server para remover gargalos de I/O e automatizei rotinas de manutenção e health checks em T-SQL.',
      },
      {
        en: 'Connected on-premises relational instances with Azure SQL Database under strict LGPD access controls.',
        pt: 'Integrei bancos relacionais on-premises com Azure SQL Database sob controles de acesso e conformidade com a LGPD.',
      },
    ],
  },
  {
    id: 'ambev',
    company: 'Cervejaria Ambev (AB InBev)',
    companyContext: {
      en: 'Supply Chain & Logistics Analytics',
      pt: 'Analytics de Logística & Supply Chain',
    },
    role: { en: 'Data Analyst (Intern)', pt: 'Analista de Dados (Estágio)' },
    period: { en: 'Aug 2025 – Apr 2026', pt: 'Ago 2025 – Abr 2026' },
    location: 'São Luís, MA',
    stack: ['Python (Pandas, NumPy)', 'SQL', 'SAP ERP', 'Looker Studio', 'Power BI', 'Google Apps Script'],
    bullets: [
      {
        en: 'Automated SAP ERP logistics ETL pipelines in Python (Pandas, NumPy), cutting manual prep time by 90% (10 minutes down to 1 minute per cycle).',
        pt: 'Automatizei pipelines ETL de dados logísticos do SAP ERP em Python (Pandas, NumPy), cortando 90% do tempo manual (10 min para 1 min por ciclo).',
      },
      {
        en: 'Standardized supply chain KPIs in SQL with cleaning rules that reached 100% accuracy, built warehouse entry tools (+40% faster), and maintained Looker Studio & Power BI dashboards.',
        pt: 'Padronizei KPIs em SQL atingindo 100% de precisão, criei ferramentas internas (+40% velocidade no armazém) e mantive dashboards no Looker Studio e Power BI.',
      },
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Universidade Federal do Maranhão (UFMA)',
    degree: {
      en: 'B.E. in Computer Engineering',
      pt: 'Bacharelado em Engenharia da Computação',
    },
    period: {
      en: 'Completed Dec 2026 · Ceremony Feb 2027',
      pt: 'Concluído Dez 2026 · Colação Fev 2027',
    },
  },
  {
    institution: 'Universidade Federal do Maranhão (UFMA)',
    degree: {
      en: 'B.S. in Interdisciplinary Science & Technology',
      pt: 'Bacharelado Interdisciplinar em Ciência e Tecnologia',
    },
    period: {
      en: 'Completed Dec 2025',
      pt: 'Concluído Dez 2025',
    },
  },
];

export const STACK_GROUPS = [
  {
    domain: { en: 'Pipelines & Modeling', pt: 'Pipelines & Modelagem' },
    tools: 'dbt Core, Apache Airflow, VTOM, Medallion, Kimball Star Schema, SCD Type 2, Data Quality, Data Lineage',
    evidence: { en: 'Bomzai · E-Commerce MDS · SQL Server DW', pt: 'Bomzai · E-Commerce MDS · SQL Server DW' },
  },
  {
    domain: { en: 'Cloud & Infrastructure', pt: 'Cloud & Infraestrutura' },
    tools: 'Snowflake (FinOps), AWS, Microsoft Azure (ADLS Gen2, Azure SQL), Google Cloud (BigQuery, GCS), Terraform',
    evidence: { en: 'Bomzai · Pulse · MovieLens · Oceanix', pt: 'Bomzai · Pulse · MovieLens · Oceanix' },
  },
  {
    domain: { en: 'Databases & Reliability', pt: 'Bancos & Estabilidade' },
    tools: 'PostgreSQL (16/18), SQL Server, T-SQL, Query Tuning, Patroni, etcd, HAProxy, PgBouncer, MongoDB',
    evidence: { en: 'Pulse (200+ stores) · Postgres HA Lab · VIGITEL', pt: 'Pulse (200+ lojas) · Postgres HA Lab · VIGITEL' },
  },
  {
    domain: { en: 'Languages, CI/CD & BI', pt: 'Linguagens, CI/CD & BI' },
    tools: 'SQL, Python (Pandas, NumPy, FastAPI), Docker, GitLab CI, GitHub Actions, Power BI, Looker Studio, Metabase',
    evidence: { en: 'Bomzai · Ambev · VIGITEL CI/CD', pt: 'Bomzai · Ambev · VIGITEL CI/CD' },
  },
];

// Clearly separated complementary exploration — never tied to Bomzai
export const COMPLEMENTARY_EXPLORATION = {
  label: { en: 'Also exploring', pt: 'Estudos complementares' },
  tools: 'Databricks · Apache Spark / PySpark · Delta Lake',
  note: {
    en: 'Personal study and side-project use (PySpark runs inside Oceanix). Separate from my current employer production stack.',
    pt: 'Estudos pessoais e projetos paralelos (PySpark usado no Oceanix). Separado da stack de produção na Bomzai.',
  },
};

export const SUPPORTING_PROJECTS = [
  {
    repo: 'freelascope-ai',
    title: 'FreelaScope AI',
    kind: { en: 'Scope & Budget Tool', pt: 'Ferramenta de Escopo' },
    description: {
      en: 'Zero-framework scope and budget estimator with AI-assisted WBS breakdown, +20% safety buffer, and live USD–BRL conversion.',
      pt: 'Estimador de escopo e orçamento sem frameworks, com decomposição WBS via IA, margem de segurança de +20% e câmbio USD–BRL ao vivo.',
    },
    url: 'https://github.com/KevenGustavo/freelascope-ai',
  },
  {
    repo: 'Desafio_Lighthouse',
    title: 'Indicium Lighthouse Case',
    kind: { en: 'Analytics & Forecasting', pt: 'Analytics & Previsão' },
    description: {
      en: 'Maritime retail analytics case: Python cleaning, SQL modeling, demand forecasting, product recommendations, and Docker.',
      pt: 'Case de varejo náutico: limpeza em Python, modelagem SQL, previsão de demanda, recomendação e Docker.',
    },
    url: 'https://github.com/KevenGustavo/Desafio_Lighthouse',
  },
  {
    repo: 'SGBP',
    title: 'SGBP — Asset Manager ERP',
    kind: { en: 'Client Delivery (UFMA)', pt: 'Entrega Real (UFMA)' },
    description: {
      en: 'Inventory & asset lifecycle web system built for UFMA Computer Engineering with full audit trails, PDF reports, and PostgreSQL.',
      pt: 'Sistema web de patrimônio entregue à coordenação de Eng. da Computação (UFMA), com trilha de auditoria, PDFs e PostgreSQL.',
    },
    url: 'https://github.com/KevenGustavo/SGBP',
  },
];
