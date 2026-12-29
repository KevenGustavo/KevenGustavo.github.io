export type Lang = 'en' | 'pt';

export interface BilingualText {
  en: string;
  pt: string;
}

export interface ArchitectureStage {
  label: string;
  tech: string;
  detail: BilingualText;
  accent?: 'cyan' | 'emerald' | 'amber' | 'violet';
}

export interface ProjectCase {
  id: string;
  repo: string;
  category: 'mds' | 'ha' | 'cloud' | 'fullstack';
  categoryLabel: BilingualText;
  title: BilingualText;
  oneLiner: BilingualText;
  headlineMetric: string;
  headlineMetricLabel: BilingualText;
  role: BilingualText;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  pdfCard?: string;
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
  tag: BilingualText;
  title: BilingualText;
  outcome: BilingualText;
  deliverables: BilingualText[];
  proofLink: {
    label: BilingualText;
    caseId?: string;
    href?: string;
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
    pt: 'São Luís, MA — Brasil (UTC-3)',
  },
  overlap: {
    en: 'US & EU Time Zone Overlap • English C1',
    pt: 'Overlap EUA & Europa • Inglês C1',
  },
  roleTitle: {
    en: 'Data Engineer & Analytics Engineer',
    pt: 'Engenheiro de Dados & Analytics Engineer',
  },
  heroHeadline: {
    en: 'Building resilient cloud data platforms, governed ELT pipelines, and high-availability databases.',
    pt: 'Construindo plataformas de dados em nuvem, pipelines ELT governados e bancos de alta disponibilidade.',
  },
  heroSubhead: {
    en: 'Data Engineer with hands-on production delivery across Snowflake, dbt, Apache Airflow, AWS, PostgreSQL HA, SQL, and Python. I focus on turning fragmented operational sources into reliable, low-latency, cost-efficient analytics layers.',
    pt: 'Engenheiro de Dados com atuação em produção usando Snowflake, dbt, Apache Airflow, AWS, PostgreSQL HA, SQL e Python. Meu foco é transformar fontes operacionais fragmentadas em camadas analíticas confiáveis, rápidas e eficientes em custo.',
  },
  heroMetrics: [
    {
      value: '99.99%+',
      label: {
        en: 'Uptime across 200+ retail stores',
        pt: 'Uptime em 200+ lojas de varejo',
      },
      source: {
        en: 'Docker • HAProxy • PgBouncer',
        pt: 'Docker • HAProxy • PgBouncer',
      },
    },
    {
      value: '-90%',
      label: {
        en: 'Manual ETL cycle time (10m → 1m)',
        pt: 'Tempo manual de ETL (10m → 1m)',
      },
      source: {
        en: 'SAP ERP → Python • Ambev',
        pt: 'SAP ERP → Python • Ambev',
      },
    },
    {
      value: 'RPO = 0',
      label: {
        en: '26.08s automated failover (Chaos Lab)',
        pt: '26,08s de auto-failover (Chaos Lab)',
      },
      source: {
        en: 'PostgreSQL 16 • Patroni • etcd',
        pt: 'PostgreSQL 16 • Patroni • etcd',
      },
    },
    {
      value: '3 Clouds',
      label: {
        en: 'AWS, Azure (IaC) & GCP architectures',
        pt: 'Arquiteturas em AWS, Azure e GCP',
      },
      source: {
        en: 'Snowflake • ADLS Gen2 • BigQuery',
        pt: 'Snowflake • ADLS Gen2 • BigQuery',
      },
    },
  ],
};

export const UI_COPY = {
  skipToContent: { en: 'Skip to main content', pt: 'Pular para o conteúdo principal' },
  nav: {
    cases: { en: 'Case Studies', pt: 'Projetos' },
    experience: { en: 'Experience', pt: 'Experiência' },
    consulting: { en: 'Consulting', pt: 'Consultoria' },
    stack: { en: 'Stack', pt: 'Stack' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  heroCtaPrimary: { en: 'Explore Case Studies', pt: 'Explorar Case Studies' },
  heroCtaSecondary: { en: 'Consulting & Projects', pt: 'Consultoria & Projetos' },
  heroPdfCta: { en: 'Architecture Briefs (PDF)', pt: 'One-Pagers de Arquitetura (PDF)' },
  sections: {
    casesEyebrow: { en: 'VERIFIABLE PROOF OF EXECUTION', pt: 'PROVA VERIFICÁVEL DE EXECUÇÃO' },
    casesTitle: { en: 'Selected Engineering Case Studies', pt: 'Estudos de Caso de Engenharia' },
    casesSubtitle: {
      en: 'Production-minded architectures showcasing ELT modeling, high-availability databases, multi-cloud infrastructure as code, and automated quality gates.',
      pt: 'Arquiteturas com rigor de produção cobrindo modelagem ELT, bancos de alta disponibilidade, infraestrutura multi-cloud como código e testes automatizados.',
    },
    expEyebrow: { en: 'TRACK RECORD', pt: 'TRAJETÓRIA PROFISSIONAL' },
    expTitle: { en: 'Experience & Academic Foundation', pt: 'Experiência & Formação Acadêmica' },
    expSubtitle: {
      en: 'Consistent delivery across international data consulting, high-throughput retail databases, and global brewing logistics.',
      pt: 'Entregas consistentes em consultoria internacional de dados, bancos de alta concorrência no varejo e logística industrial.',
    },
    consultingEyebrow: { en: 'ADVISORY & SELECTED PROJECTS', pt: 'CONSULTORIA & PROJETOS SELECIONADOS' },
    consultingTitle: {
      en: 'Independent Consulting & Technical Engagements',
      pt: 'Consultoria Técnica & Projetos Sob Demanda',
    },
    consultingSubtitle: {
      en: 'Available for scoped advisory, technical diagnostics, and select data engineering engagements designed for predictable outcomes, clean handover, and zero production disruption.',
      pt: 'Disponível para diagnósticos técnicos, consultoria pontual e projetos selecionados de engenharia de dados com foco em previsibilidade, governança e autonomia para seu time.',
    },
    processTitle: { en: 'How Engagements Work', pt: 'Como Funciona o Trabalho' },
    stackEyebrow: { en: 'EVIDENCE-BACKED SKILLS', pt: 'COMPETÊNCIAS COM PROVA REAL' },
    stackTitle: { en: 'Technical Stack Matrix', pt: 'Matriz Técnica por Domínio' },
    stackSubtitle: {
      en: 'Every core technology below is backed by real production work or documented public repositories — no vanity percentages or unverified badges.',
      pt: 'Cada tecnologia principal abaixo é sustentada por atuação real em produção ou repositório público documentado — sem barras arbitrárias ou siglas órfãs.',
    },
    moreEyebrow: { en: 'BEYOND CORE PIPELINES', pt: 'ALÉM DOS PIPELINES PRINCIPAIS' },
    moreTitle: { en: 'Supporting Projects & GitHub Activity', pt: 'Projetos Complementares & Pulso no GitHub' },
    contactEyebrow: { en: 'GET IN TOUCH', pt: 'VAMOS CONVERSAR' },
    contactTitle: {
      en: 'Hiring a Data Engineer or planning a scoped data project?',
      pt: 'Contratando Engenheiro de Dados ou planejando um projeto sob demanda?',
    },
    contactSubtitle: {
      en: 'Based in Brazil (UTC-3) with full US/EU time zone overlap and C1 English. Reach out directly by email or LinkedIn — I reply within 24 hours.',
      pt: 'Baseado no Brasil (UTC-3) com excelente sobreposição com EUA e Europa e inglês C1. Entre em contato direto por e-mail ou LinkedIn — respondo em até 24h.',
    },
  },
  filters: {
    all: { en: 'All (6)', pt: 'Todos (6)' },
    mds: { en: 'Modern Data Stack', pt: 'Modern Data Stack' },
    ha: { en: 'Databases & HA', pt: 'Bancos & Alta Disp.' },
    cloud: { en: 'Multi-Cloud & IaC', pt: 'Multi-Cloud & IaC' },
    fullstack: { en: 'Data Platform & CI/CD', pt: 'Plataforma & CI/CD' },
  },
  buttons: {
    readCase: { en: 'Architecture Deep Dive', pt: 'Ver Arquitetura & ADRs' },
    viewRepo: { en: 'GitHub Repo', pt: 'Repositório' },
    liveDemo: { en: 'Live Demo', pt: 'Demo ao Vivo' },
    pdfBrief: { en: '1-Page PDF', pt: 'PDF Executivo' },
    copyEmail: { en: 'Copy Email', pt: 'Copiar E-mail' },
    emailCopied: { en: 'Email copied to clipboard', pt: 'E-mail copiado!' },
    sendEmail: { en: 'Email Me Directly', pt: 'Enviar E-mail' },
    requestScope: { en: 'Discuss this scope', pt: 'Conversar sobre este escopo' },
    close: { en: 'Close', pt: 'Fechar' },
  },
  dialog: {
    problem: { en: 'Context & Engineering Problem', pt: 'Contexto & Problema de Engenharia' },
    constraints: { en: 'Constraints & Requirements', pt: 'Restrições & Requisitos' },
    architecture: { en: 'System Architecture & Data Flow', pt: 'Arquitetura do Sistema & Fluxo de Dados' },
    decisions: { en: 'Architecture Decision Records (Trade-offs)', pt: 'Decisões Arquiteturais (ADRs & Trade-offs)' },
    results: { en: 'Verified Outcomes', pt: 'Resultados Verificados' },
    repro: { en: 'Reproducibility & Quality', pt: 'Reprodutibilidade & Qualidade' },
  },
};

export const FLAGSHIP_CASES: ProjectCase[] = [
  {
    id: 'ecommerce-mds',
    repo: 'mds-mongodb-dbt-project',
    category: 'mds',
    categoryLabel: { en: 'Modern Data Stack • ELT', pt: 'Modern Data Stack • ELT' },
    title: {
      en: 'E-Commerce Modern Data Stack',
      pt: 'E-Commerce Modern Data Stack',
    },
    oneLiner: {
      en: 'End-to-end ELT pipeline ingesting nested NoSQL JSON orders from MongoDB into PostgreSQL, modeled with dbt Core (Medallion & Star Schema), gated via Airflow Cosmos, and served in Metabase.',
      pt: 'Pipeline ELT ponta a ponta ingerindo pedidos JSON aninhados do MongoDB no PostgreSQL, modelado em dbt Core (Medallion & Star Schema), orquestrado com Airflow Cosmos e servido no Metabase.',
    },
    headlineMetric: 'Zero XCom Bloat',
    headlineMetricLabel: {
      en: 'Atomic Python batching + dbt DAG gating',
      pt: 'Lotes atômicos em Python + gating via dbt',
    },
    role: { en: 'Sole Data Engineer & Architect', pt: 'Engenheiro de Dados & Arquiteto' },
    stack: ['Python', 'MongoDB', 'PostgreSQL', 'Apache Airflow (Cosmos)', 'dbt Core', 'Metabase', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/mds-mongodb-dbt-project',
    pdfCard: '/cards/01-ecommerce-modern-data-stack.pdf',
    stages: [
      { label: 'Source', tech: 'MongoDB', detail: { en: 'Nested JSON orders', pt: 'Pedidos JSON aninhados' }, accent: 'amber' },
      { label: 'Bronze (EL)', tech: 'Python + PG', detail: { en: 'execute_values batching', pt: 'Lotes execute_values' }, accent: 'cyan' },
      { label: 'Silver (dbt)', tech: 'Unnest + MD5', detail: { en: 'WITH ORDINALITY keys', pt: 'Chaves WITH ORDINALITY' }, accent: 'cyan' },
      { label: 'Gold (dbt)', tech: 'Star Schema', detail: { en: 'Revenue & AOV marts', pt: 'Marts de receita e ticket' }, accent: 'emerald' },
      { label: 'BI & QA', tech: 'Cosmos + BI', detail: { en: 'Contract gates + Metabase', pt: 'Testes + Metabase' }, accent: 'violet' },
    ],
    problem: {
      en: 'Operational e-commerce orders live as deeply nested MongoDB JSON documents (1 order with variable item arrays), making analytical aggregations slow and error-prone while naive Airflow task passing overflows metadata memory (XCom Bloat).',
      pt: 'Pedidos operacionais de e-commerce chegam em documentos JSON altamente aninhados no MongoDB, tornando agregações analíticas lentas e sujeitas a duplicações, enquanto transferências ingênuas entre tasks do Airflow sobrecarregam o banco de metadados (XCom Bloat).',
    },
    constraints: {
      en: 'Must guarantee deterministic grain alignment from order-level to item-level, block downstream BI updates on contract violations, and run 100% reproducibly inside local Docker containers via Astro CLI.',
      pt: 'Garantir alinhamento determinístico de granularidade (pedido → item), interromper cargas downstream em falhas de contrato de dados e rodar de forma 100% reproduzível em Docker via Astro CLI.',
    },
    decisions: [
      {
        title: { en: 'Atomic Python TaskFlow + psycopg2.extras.execute_values', pt: 'TaskFlow atômico em Python + execute_values' },
        detail: {
          en: 'Centralized extraction and Bronze loading inside a single atomic Python task using batched execute_values instead of serializing payloads through Airflow XComs, eliminating memory spikes.',
          pt: 'Centralizei extração e carga Bronze em uma única task atômica com execute_values em lote, evitando serialização pesada no XCom do Airflow e gargalos de memória.',
        },
      },
      {
        title: { en: 'PostgreSQL WITH ORDINALITY + Deterministic MD5 Surrogate Keys', pt: 'WITH ORDINALITY + Surrogate Keys MD5 determinísticas' },
        detail: {
          en: 'Exploded nested JSON arrays in dbt Silver while tracking array position via WITH ORDINALITY, generating idempotent MD5 surrogate keys to prevent grain drift across reruns.',
          pt: 'Achatamento dos arrays JSON na camada Silver do dbt preservando a posição do item via WITH ORDINALITY e gerando chaves substitutas MD5 idempotentes.',
        },
      },
      {
        title: { en: 'Astronomer Cosmos Native Task Groups', pt: 'Task Groups nativos com Astronomer Cosmos' },
        detail: {
          en: 'Compiled dbt models and schema.yml contract tests directly into Airflow DAG dependencies so any quality failure halts Gold materialization before dashboards refresh.',
          pt: 'Integração do dbt via Astronomer Cosmos compilando modelos e testes schema.yml em tasks nativas do Airflow, bloqueando a camada Gold em caso de inconsistência.',
        },
      },
    ],
    results: [
      {
        en: 'Clean Gold Star Schema powering executive Metabase dashboards (Gross/Net Revenue, AOV, regional trends) with zero aggregation anomalies.',
        pt: 'Star Schema limpo na camada Gold alimentando dashboard executivo no Metabase (Receita Bruta/Líquida, Ticket Médio) sem anomalias de agregação.',
      },
      {
        en: 'Strict Silver/Gold schema isolation via custom dbt macros and automated contract testing on every pipeline run.',
        pt: 'Isolamento estrito de schemas Silver e Gold via macros customizadas no dbt e validação automática em cada execução.',
      },
    ],
    reproducibility: {
      en: 'Full Docker & Astro CLI setup with .env.example, seeded MongoDB generator, dbt tests, and visual dashboard proof.',
      pt: 'Ambiente completo em Docker e Astro CLI com .env.example, gerador de carga MongoDB, testes dbt e evidência do dashboard.',
    },
  },
  {
    id: 'postgres-ha-chaos',
    repo: 'postgres-ha-auto-failover-lab',
    category: 'ha',
    categoryLabel: { en: 'Database Reliability • SRE & Chaos', pt: 'Confiabilidade de Bancos • SRE & Chaos' },
    title: {
      en: 'PostgreSQL 16 HA & Chaos Engineering Lab',
      pt: 'PostgreSQL 16 HA & Engenharia do Caos',
    },
    oneLiner: {
      en: 'Zero-data-loss distributed PostgreSQL 16 cluster orchestrated by Patroni, etcd (Raft consensus), and HAProxy — empirically validated under unannounced leader kills via a multithreaded Python SRE suite.',
      pt: 'Cluster distribuído PostgreSQL 16 com zero perda de dados orquestrado por Patroni, etcd (consenso Raft) e HAProxy — validado empiricamente sob quedas forçadas do líder com suíte SRE multithread em Python.',
    },
    headlineMetric: 'RPO = 0 | 26.08s RTO',
    headlineMetricLabel: {
      en: 'Empirically verified under live leader crash',
      pt: 'Validado empiricamente sob queda do líder',
    },
    role: { en: 'Database & Reliability Engineer', pt: 'Engenheiro de Bancos & Confiabilidade' },
    stack: ['PostgreSQL 16', 'Patroni', 'etcd (Raft)', 'HAProxy', 'Docker Compose', 'Python (Multithreading)'],
    githubUrl: 'https://github.com/KevenGustavo/postgres-ha-auto-failover-lab',
    pdfCard: '/cards/02-postgresql-ha-chaos-lab.pdf',
    stages: [
      { label: 'Chaos Suite', tech: 'Python SRE', detail: { en: 'Live writes + docker kill', pt: 'Escritas contínuas + kill' }, accent: 'amber' },
      { label: 'Routing', tech: 'HAProxy L4/L7', detail: { en: 'Patroni HTTP health checks', pt: 'Health checks HTTP Patroni' }, accent: 'cyan' },
      { label: 'Consensus', tech: '3-Node etcd', detail: { en: 'Raft quorum (N/2 + 1)', pt: 'Quórum Raft (N/2 + 1)' }, accent: 'violet' },
      { label: 'Failover', tech: 'Patroni', detail: { en: 'Leader election & fencing', pt: 'Eleição & fencing' }, accent: 'cyan' },
      { label: 'Storage', tech: 'PostgreSQL 16', detail: { en: 'Streaming sync + pg_rewind', pt: 'Réplicas + pg_rewind' }, accent: 'emerald' },
    ],
    problem: {
      en: 'High-throughput transactional systems cannot afford silent split-brain corruption or manual failover intervention when the primary database node unexpectedly dies.',
      pt: 'Sistemas transacionais de alto volume não podem sofrer corrupção por split-brain nem depender de intervenção manual quando o nó primário do banco cai de forma inesperada.',
    },
    constraints: {
      en: 'Guarantee CP (Consistency + Partition Tolerance) semantics under network or host failure, preserve every committed financial row (RPO = 0), and automatically reconcile returning nodes without manual rebuilds.',
      pt: 'Garantir semântica CP (Consistência + Tolerância a Partições) sob falhas de host, preservar 100% das transações confirmadas (RPO = 0) e reintegrar o nó antigo automaticamente.',
    },
    decisions: [
      {
        title: { en: '3-Node Quorum Architecture (N/2 + 1 = 2) instead of 2 Nodes', pt: 'Topologia de 3 Nós (Quórum N/2 + 1 = 2) em vez de 2' },
        detail: {
          en: 'A 2-node cluster freezes writes on a single failure to avoid split-brain. With 3 etcd + PostgreSQL nodes, losing an entire host preserves majority quorum and elects a new leader deterministically.',
          pt: 'Em 2 nós, uma única queda congela escritas para evitar split-brain. Com 3 nós etcd + PostgreSQL, perder um host mantém maioria de quórum e promove um novo líder com segurança.',
        },
      },
      {
        title: { en: 'HAProxy L4 TCP Routing + L7 Patroni REST Health Checks', pt: 'HAProxy TCP L4 + Health Checks REST L7 do Patroni' },
        detail: {
          en: 'Separated connection routing from database leadership detection: HAProxy polls Patroni HTTP endpoints so write traffic immediately drains from dead leaders and routes to the newly elected primary.',
          pt: 'Roteamento desacoplado da detecção de liderança: o HAProxy consulta endpoints HTTP do Patroni e redireciona automaticamente o tráfego de escrita para o novo primário.',
        },
      },
      {
        title: { en: 'Automated Self-Healing via pg_rewind', pt: 'Auto-reconciliação via pg_rewind' },
        detail: {
          en: 'Configured Patroni to execute pg_rewind automatically when a killed primary returns, reconciling diverged WAL timelines and rejoining it cleanly as a healthy streaming replica.',
          pt: 'Configuração de pg_rewind automático no Patroni para reconciliar divergências de WAL quando o líder anterior retorna, reintegrando-o como réplica saudável.',
        },
      },
    ],
    results: [
      {
        en: 'Empirical Chaos Acceptance Suite verified RPO = 0 (zero committed rows lost) during live write injection.',
        pt: 'Suíte empírica de Engenharia do Caos comprovou RPO = 0 (zero transações confirmadas perdidas) sob carga ativa.',
      },
      {
        en: 'Measured deterministic end-to-end auto-failover RTO of 26.08 seconds with zero human intervention.',
        pt: 'RTO determinístico medido de 26,08 segundos de ponta a ponta sem qualquer intervenção humana.',
      },
    ],
    reproducibility: {
      en: 'Single docker compose up spins up the full 3-node cluster, HAProxy router, and Python multithreaded chaos verification scripts.',
      pt: 'Um único docker compose up sobe o cluster de 3 nós, HAProxy e os scripts Python multithread de validação de caos.',
    },
  },
  {
    id: 'sql-medallion-dw',
    repo: 'data-warehouse-project',
    category: 'mds',
    categoryLabel: { en: 'Enterprise Data Warehousing • Kimball', pt: 'Data Warehousing Corporativo • Kimball' },
    title: {
      en: 'Enterprise SQL Server Medallion Data Warehouse',
      pt: 'Data Warehouse Medallion em SQL Server',
    },
    oneLiner: {
      en: 'Automated Enterprise Data Warehouse integrating CRM & ERP feeds in SQL Server 2022 with T-SQL Stored Procedures, Window Functions, SCD Type 2 history, Kimball Star Schema, and SQL QA gates.',
      pt: 'Data Warehouse corporativo automatizado integrando fontes CRM e ERP no SQL Server 2022 com Stored Procedures T-SQL, Window Functions, histórico SCD Type 2, Star Schema Kimball e gates de QA em SQL.',
    },
    headlineMetric: '100% Integrity',
    headlineMetricLabel: {
      en: 'Zero Cartesian fan-outs • SCD Type 2 tracked',
      pt: 'Zero fan-outs cartesianos • SCD Type 2',
    },
    role: { en: 'Data Warehouse Architect & Developer', pt: 'Arquiteto & Desenvolvedor de Data Warehouse' },
    stack: ['SQL Server 2022', 'T-SQL', 'Python (pyodbc)', 'Kimball Star Schema', 'SCD Type 2', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/data-warehouse-project',
    pdfCard: '/cards/03-sql-server-medallion-dw.pdf',
    stages: [
      { label: 'Sources', tech: 'CRM + ERP', detail: { en: 'Disjointed raw CSV feeds', pt: 'Bases brutas CRM e ERP' }, accent: 'amber' },
      { label: 'Bronze', tech: 'BULK INSERT', detail: { en: 'Immutable audit staging', pt: 'Staging imutável auditável' }, accent: 'cyan' },
      { label: 'Silver', tech: 'T-SQL Procs', detail: { en: 'ROW_NUMBER + LEAD SCD2', pt: 'Dedup + SCD Type 2' }, accent: 'cyan' },
      { label: 'Gold', tech: 'Star Schema', detail: { en: 'fact_sales + dimensions', pt: 'Fatos e dimensões Kimball' }, accent: 'emerald' },
      { label: 'QA Gates', tech: 'SQL Checks', detail: { en: 'Integrity & zero fan-out', pt: 'Integridade & zero fan-out' }, accent: 'violet' },
    ],
    problem: {
      en: 'Disjointed CRM and ERP systems suffer from duplicate keys, shifting customer/product attributes over time, and silent Cartesian fan-outs when analysts join raw tables directly for reporting.',
      pt: 'Sistemas CRM e ERP desconectados apresentam chaves duplicadas, atributos históricos mutáveis e explosão cartesiana (fan-outs) silenciosa quando cruzados diretamente em relatórios.',
    },
    constraints: {
      en: 'Deliver high-throughput ingestion into SQL Server 2022 while preserving immutable raw audit lineage, tracking historical attribute changes, and isolating BI tools from upstream key mutations.',
      pt: 'Garantir ingestão rápida no SQL Server 2022 preservando linhagem bruta imutável, histórico de atributos ao longo do tempo e isolamento completo das ferramentas de BI.',
    },
    decisions: [
      {
        title: { en: 'Python (pyodbc) Orchestrator + Native BULK INSERT', pt: 'Orquestrador Python (pyodbc) + BULK INSERT nativo' },
        detail: {
          en: 'Automated end-to-end Bronze/Silver/Gold stored procedure execution from Python while delegating heavy raw file ingestion to SQL Server BULK INSERT for throughput.',
          pt: 'Orquestração automatizada em Python acionando Stored Procedures por camada e delegando carga massiva ao BULK INSERT nativo do SQL Server.',
        },
      },
      {
        title: { en: 'Window Functions (ROW_NUMBER & LEAD) for Dedup & SCD Type 2', pt: 'Window Functions (ROW_NUMBER e LEAD) para Dedup & SCD2' },
        detail: {
          en: 'Used deterministic T-SQL windowing to remove duplicate operational snapshots and construct clean validity intervals (SCD Type 2) without procedural row-by-row cursors.',
          pt: 'Uso determinístico de Window Functions em T-SQL para deduplicação e construção de intervalos históricos SCD Type 2 sem cursores lentos linha a linha.',
        },
      },
      {
        title: { en: 'First-Class Automated SQL QA Assertions', pt: 'Testes automatizados de QA em SQL como gate obrigatório' },
        detail: {
          en: 'Built dedicated verification scripts validating surrogate key uniqueness, 100% referential integrity across dimension lookups, and zero row-count multiplication from joins.',
          pt: 'Scripts dedicados validando unicidade de chaves substitutas, 100% de integridade referencial nos lookups e ausência de multiplicação indevida de linhas.',
        },
      },
    ],
    results: [
      {
        en: '100% referential integrity across Gold Star Schema views (fact_sales, dim_customers, dim_products).',
        pt: '100% de integridade referencial nas views Gold Star Schema (fact_sales, dim_customers, dim_products).',
      },
      {
        en: 'Fully containerized SQL Server 2022 warehouse reproducible via Docker Compose and Python pipeline runner.',
        pt: 'Warehouse SQL Server 2022 totalmente conteinerizado e reproduzível via Docker Compose e runner Python.',
      },
    ],
    reproducibility: {
      en: 'Includes Docker Compose SQL Server setup, DDL/DML scripts, Python orchestrator, sample ERP/CRM datasets, and SQL QA test suite.',
      pt: 'Inclui Docker Compose para SQL Server, scripts DDL/DML, orquestrador Python, datasets ERP/CRM e suíte de testes SQL.',
    },
  },
  {
    id: 'vigitel-platform',
    repo: 'vigitel-dashboard',
    category: 'fullstack',
    categoryLabel: { en: 'Full-Stack Data Platform • CI/CD • Live', pt: 'Plataforma de Dados Full-Stack • CI/CD • Live' },
    title: {
      en: 'VIGITEL Longitudinal Health Data Platform',
      pt: 'Plataforma Analítica Epidemiológica VIGITEL',
    },
    oneLiner: {
      en: '18-year Brazilian Ministry of Health epidemiological data pipeline (2006–2024, 27 capitals) with PostgreSQL 18 Medallion modeling, async FastAPI BFF (5–15ms latency), Vue 3/ECharts UI, and 83 CI/CD tests.',
      pt: 'Pipeline longitudinal de 18 anos do Ministério da Saúde (2006–2024, 27 capitais) com camada Medallion em PostgreSQL 18, API assíncrona FastAPI (5–15ms), frontend Vue 3/ECharts e 83 testes em CI/CD.',
    },
    headlineMetric: '5–15ms API | 83 Tests',
    headlineMetricLabel: {
      en: 'Live production app + GitHub Actions CI/CD',
      pt: 'Aplicação live em produção + CI/CD',
    },
    role: { en: 'Creator & Lead Engineer (UFMA Capstone)', pt: 'Autor & Engenheiro Responsável (TCC UFMA)' },
    stack: ['PostgreSQL 18', 'Python', 'FastAPI', 'Vue 3', 'ECharts', 'Docker', 'GitHub Actions CI/CD'],
    githubUrl: 'https://github.com/KevenGustavo/vigitel-dashboard',
    liveUrl: 'https://vigitel-dashboard.vercel.app',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    stages: [
      { label: 'Public Data', tech: 'VIGITEL 06–24', detail: { en: '18-year survey microdata', pt: 'Série histórica 2006–2024' }, accent: 'amber' },
      { label: 'Warehouse', tech: 'PostgreSQL 18', detail: { en: 'Medallion + Star Schema', pt: 'Medallion + Star Schema' }, accent: 'cyan' },
      { label: 'Data API', tech: 'Async FastAPI', detail: { en: 'Edge HTTP cache (5–15ms)', pt: 'Cache HTTP (5–15ms)' }, accent: 'emerald' },
      { label: 'Analytics UI', tech: 'Vue 3 + ECharts', detail: { en: '27 capitals interactive BI', pt: 'BI interativo 27 capitais' }, accent: 'cyan' },
      { label: 'CI/CD', tech: 'GH Actions', detail: { en: 'Security audit + 83 tests', pt: 'Auditoria + 83 testes' }, accent: 'violet' },
    ],
    problem: {
      en: 'Public health survey datasets spanning 18 years contain inconsistent schemas across annual editions and encoded "magic nulls" (777/888/999) that distort epidemiological indicators if aggregated naively.',
      pt: 'Microdados públicos de saúde ao longo de 18 anos apresentam variações de schema entre edições e códigos "nulos mágicos" (777/888/999) que distorcem indicadores se agregados sem higienização rigorosa.',
    },
    constraints: {
      en: 'Serve interactive longitudinal filters across 27 Brazilian capitals with sub-20ms API responses while enforcing automated regression, linting, and security checks on every commit.',
      pt: 'Entregar filtros longitudinais interativos para 27 capitais com latência abaixo de 20ms, mantendo regressão automatizada, lint e auditoria de segurança em cada commit.',
    },
    decisions: [
      {
        title: { en: 'PostgreSQL 18 Medallion Sanitization for Magic Nulls', pt: 'Higienização Medallion no PostgreSQL 18 para Nulos Mágicos' },
        detail: {
          en: 'Normalized 18 annual schemas into a unified Star Schema, systematically filtering statistical sentinel codes (777/888/999) before pre-aggregating Gold indicators.',
          pt: 'Padronização dos 18 anos em Star Schema unificado, tratando sistematicamente códigos sentinela (777/888/999) antes das agregações na camada Gold.',
        },
      },
      {
        title: { en: 'Async FastAPI BFF + Edge HTTP Caching', pt: 'FastAPI assíncrono (BFF) + Cache HTTP de borda' },
        detail: {
          en: 'Decoupled analytical queries behind an asynchronous FastAPI backend with cache headers, driving repeat analytical query latency down to 5–15ms.',
          pt: 'Consultas analíticas desacopladas em backend FastAPI assíncrono com cabeçalhos de cache HTTP, reduzindo a latência para 5–15ms.',
        },
      },
      {
        title: { en: 'Automated GitHub Actions CI/CD DAG', pt: 'Esteira CI/CD automatizada no GitHub Actions' },
        detail: {
          en: 'Configured continuous integration running 83 automated tests and security audits to verify pipeline contracts and API reliability before deployment.',
          pt: 'Integração contínua executando 83 testes automatizados e auditorias de segurança antes de cada entrega.',
        },
      },
    ],
    results: [
      {
        en: 'Live, publicly accessible analytical dashboard covering 18 years of health risk indicators across all 27 Brazilian capitals.',
        pt: 'Dashboard analítico público em produção cobrindo 18 anos de indicadores de saúde em todas as 27 capitais brasileiras.',
      },
      {
        en: '5–15ms cached API latency backed by 83 passing automated tests in GitHub Actions (UFMA Computer Engineering thesis capstone).',
        pt: 'Latência de 5–15ms com cache e 83 testes automatizados no GitHub Actions (base do TCC em Engenharia da Computação na UFMA).',
      },
    ],
    reproducibility: {
      en: 'Live demo deployed on Vercel + Docker Compose local stack, uv lockfile, SQL migrations, and GitHub Actions workflow.',
      pt: 'Demo ao vivo na Vercel + stack local em Docker Compose, uv.lock, migrações SQL e workflow no GitHub Actions.',
    },
  },
  {
    id: 'gcp-movielens',
    repo: 'movie-analytics-pipeline',
    category: 'cloud',
    categoryLabel: { en: 'Google Cloud Platform • Cloud ELT', pt: 'Google Cloud Platform • ELT em Nuvem' },
    title: {
      en: 'GCP MovieLens Analytics Pipeline',
      pt: 'Pipeline Analítico MovieLens em GCP',
    },
    oneLiner: {
      en: 'Cloud-native Modern Data Stack ELT pipeline on Google Cloud Platform orchestrating raw landing in GCS, dimensional modeling and SQL quality checks in BigQuery via Airflow, and BI in Metabase.',
      pt: 'Pipeline ELT cloud-native na Google Cloud Platform orquestrando ingestão no GCS, modelagem dimensional e validações de qualidade no BigQuery via Apache Airflow e visualização no Metabase.',
    },
    headlineMetric: 'GCS → BigQuery',
    headlineMetricLabel: {
      en: 'Airflow-orchestrated cloud dimensional warehouse',
      pt: 'Data Warehouse dimensional orquestrado em nuvem',
    },
    role: { en: 'Cloud Data Engineer', pt: 'Engenheiro de Dados Cloud' },
    stack: ['Google Cloud (GCS)', 'BigQuery', 'Apache Airflow', 'Python', 'SQL', 'Docker', 'Metabase'],
    githubUrl: 'https://github.com/KevenGustavo/movie-analytics-pipeline',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    stages: [
      { label: 'Extract', tech: 'Airflow + Python', detail: { en: 'MovieLens raw ingestion', pt: 'Ingestão bruta MovieLens' }, accent: 'amber' },
      { label: 'Data Lake', tech: 'Cloud Storage', detail: { en: 'GCS raw landing zone', pt: 'Landing zone no GCS' }, accent: 'cyan' },
      { label: 'Warehouse', tech: 'BigQuery', detail: { en: 'Dimensional SQL modeling', pt: 'Modelagem dimensional SQL' }, accent: 'emerald' },
      { label: 'Quality', tech: 'SQL DQ Gates', detail: { en: 'Automated integrity checks', pt: 'Checagens de integridade' }, accent: 'violet' },
      { label: 'Serve', tech: 'Metabase BI', detail: { en: 'Interactive analytics', pt: 'Painel interativo' }, accent: 'cyan' },
    ],
    problem: {
      en: 'Raw analytical datasets require decoupled cloud object storage, cost-aware columnar warehousing, and automated orchestration so analysts never query unvalidated source files directly.',
      pt: 'Bases analíticas brutas exigem armazenamento em nuvem desacoplado, warehouse colunar eficiente em custo e orquestração automatizada para que o BI nunca consuma dados sem validação.',
    },
    constraints: {
      en: 'Maintain clean separation between raw object storage (GCS) and analytical warehouse layers (BigQuery), with containerized local orchestration via Astro CLI.',
      pt: 'Separar claramente o armazenamento bruto (GCS) das camadas analíticas (BigQuery), com orquestração conteinerizada reproduzível via Astro CLI.',
    },
    decisions: [
      {
        title: { en: 'ELT Pushdown into BigQuery instead of Heavy In-Memory ETL', pt: 'ELT com pushdown no BigQuery em vez de ETL em memória' },
        detail: {
          en: 'Landed raw files into GCS first and leveraged BigQuery serverless SQL engine for dimensional transformations and quality assertions, optimizing compute efficiency.',
          pt: 'Ingestão bruta no GCS seguida de transformações dimensionais e testes diretamente no motor SQL serverless do BigQuery, otimizando performance e custo.',
        },
      },
      {
        title: { en: 'Automated Data Quality Checks in DAG Flow', pt: 'Gates de Data Quality integrados à DAG' },
        detail: {
          en: 'Inserted SQL verification steps inside Apache Airflow DAGs to validate schema and key integrity before exposing tables to Metabase.',
          pt: 'Etapas de validação SQL acopladas às DAGs do Apache Airflow garantindo integridade antes do consumo no Metabase.',
        },
      },
    ],
    results: [
      {
        en: 'Scalable cloud ELT architecture on GCP demonstrating multi-cloud versatility alongside AWS/Snowflake and Azure.',
        pt: 'Arquitetura ELT escalável em GCP demonstrando versatilidade multi-cloud junto a AWS/Snowflake e Azure.',
      },
      {
        en: 'Interactive Metabase analytics layer backed by validated BigQuery dimensional tables.',
        pt: 'Camada analítica interativa no Metabase sustentada por tabelas dimensionais validadas no BigQuery.',
      },
    ],
    reproducibility: {
      en: 'Containerized Astro CLI Airflow setup, modular DAGs, SQL transformation templates, and Metabase dashboard documentation.',
      pt: 'Airflow conteinerizado via Astro CLI, DAGs modulares, scripts SQL e documentação do dashboard no Metabase.',
    },
  },
  {
    id: 'oceanix-azure-iac',
    repo: 'oceanix-data-plataform',
    category: 'cloud',
    categoryLabel: { en: 'Microsoft Azure • Terraform IaC • Airflow 3', pt: 'Microsoft Azure • Terraform IaC • Airflow 3' },
    title: {
      en: 'Oceanix Azure Cloud Data Platform',
      pt: 'Plataforma de Dados Oceanix (Azure + Terraform)',
    },
    oneLiner: {
      en: 'Cloud-native Medallion Data Lake on Microsoft Azure (ADLS Gen2 Hierarchical Namespace) provisioned 100% via Terraform IaC, combining PySpark transformations and Airflow 3 Asset-aware DAGs for maritime & weather telemetry.',
      pt: 'Data Lake Medallion cloud-native no Microsoft Azure (ADLS Gen2) provisionado 100% via Terraform (IaC), combinando transformações PySpark e DAGs orientadas a Assets no Airflow 3 para telemetria marítima e climática.',
    },
    headlineMetric: '100% Terraform IaC',
    headlineMetricLabel: {
      en: 'ADLS Gen2 + Airflow 3 Asset-aware DAGs',
      pt: 'ADLS Gen2 + DAGs orientadas a Assets',
    },
    role: { en: 'Cloud Data & Platform Engineer', pt: 'Engenheiro de Dados & Plataforma Cloud' },
    stack: ['Microsoft Azure (ADLS Gen2)', 'Terraform (IaC)', 'Apache Airflow 3 (Assets)', 'PySpark', 'Python', 'Docker'],
    githubUrl: 'https://github.com/KevenGustavo/oceanix-data-plataform',
    pdfCard: '/cards/04-multi-cloud-data-platforms.pdf',
    stages: [
      { label: 'IaC Provision', tech: 'Terraform', detail: { en: 'RG + ADLS Gen2 HNS', pt: 'RG + ADLS Gen2 HNS' }, accent: 'violet' },
      { label: 'Multi-API', tech: 'GFW + Weather', detail: { en: 'Maritime & marine weather', pt: 'Navios + clima marítimo' }, accent: 'amber' },
      { label: 'Silver', tech: 'PySpark Parquet', detail: { en: 'Hive-partitioned flattening', pt: 'Parquet particionado' }, accent: 'cyan' },
      { label: 'Orchestration', tech: 'Airflow Assets', detail: { en: 'Data-aware Gold trigger', pt: 'Disparo orientado a dados' }, accent: 'cyan' },
      { label: 'Gold Enriched', tech: 'Port Analytics', detail: { en: 'Itaqui delay correlation', pt: 'Correlação Porto do Itaqui' }, accent: 'emerald' },
    ],
    problem: {
      en: 'Correlating maritime vessel delays near Porto do Itaqui with hazardous marine weather requires unifying independent external APIs on different schedules without brittle time-based cron race conditions.',
      pt: 'Correlacionar atrasos de embarcações próximos ao Porto do Itaqui com condições marítimas adversas exige integrar APIs externas independentes sem depender de agendamentos cron frágeis.',
    },
    constraints: {
      en: 'Cloud storage infrastructure must be 100% declarative and reproducible via IaC, with clean separation of Bronze/Silver/Gold filesystems and modular Python/PySpark I/O abstractions.',
      pt: 'A infraestrutura de armazenamento em nuvem precisa ser 100% declarativa via IaC, com containers Medallion segregados e camadas modulares de extração/carga.',
    },
    decisions: [
      {
        title: { en: 'Declarative Azure Provisioning with Terraform (ADLS Gen2 HNS)', pt: 'Provisionamento declarativo na Azure via Terraform (ADLS Gen2)' },
        detail: {
          en: 'Provisioned Resource Group, ADLS Gen2 with Hierarchical Namespace enabled, and dedicated bronze/silver/gold filesystems entirely in Terraform HCL for zero ClickOps drift.',
          pt: 'Provisionamento completo de Resource Group, ADLS Gen2 com Hierarchical Namespace e filesystems bronze/silver/gold em Terraform HCL, eliminando ClickOps.',
        },
      },
      {
        title: { en: 'Airflow 3 Asset-Aware Scheduling (Data-Driven Dependencies)', pt: 'Agendamento orientado a Assets no Airflow 3' },
        detail: {
          en: 'Replaced brittle time-based DAG coupling with Airflow Assets (silver_gfw_asset + silver_weather_asset), triggering the enriched Gold PySpark join automatically once both Silver datasets land.',
          pt: 'Substituição de acoplamento rígido por horário por Airflow Assets, disparando o join Gold em PySpark automaticamente assim que ambos os datasets Silver são materializados.',
        },
      },
      {
        title: { en: 'Hive-Partitioned Parquet + Modular ADLS Extractor/Loader', pt: 'Parquet com particionamento Hive + Extractor/Loader modulares' },
        detail: {
          en: 'Structured Silver and Gold outputs by year=/month=/day= partitions using reusable ADLSExtractor and ADLSLoader classes authenticated via Azure ClientSecretCredential.',
          pt: 'Organização de saídas Silver/Gold em partições year=/month=/day= com classes reutilizáveis ADLSExtractor e ADLSLoader autenticadas via Service Principal.',
        },
      },
    ],
    results: [
      {
        en: 'End-to-end reproducible Azure Data Lakehouse foundation combining Terraform IaC, Airflow 3 Assets, and PySpark.',
        pt: 'Fundação completa e reproduzível de Data Lake na Azure combinando Terraform IaC, Airflow 3 Assets e PySpark.',
      },
      {
        en: 'Enriched Gold dataset correlating maritime vessel telemetry near Porto do Itaqui with hourly marine weather conditions.',
        pt: 'Dataset Gold enriquecido cruzando telemetria de embarcações no Porto do Itaqui com condições climáticas horárias.',
      },
    ],
    reproducibility: {
      en: 'Terraform HCL modules (terraform/), Dockerized Airflow 3 DAGs (airflow/), and modular PySpark/Azure SDK scripts (src/).',
      pt: 'Módulos Terraform HCL (terraform/), DAGs Airflow 3 em Docker (airflow/) e scripts modulares PySpark/Azure SDK (src/).',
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
    // R02: Strict Bomzai production stack — NEVER include Databricks/PySpark/Delta Lake here.
    stack: ['Snowflake', 'dbt Core', 'AWS', 'PostgreSQL', 'Apache Airflow', 'VTOM', 'GitLab CI', 'SQL', 'FinOps', 'Data Quality'],
    bullets: [
      {
        en: 'Built and deployed modular cloud ELT pipelines in Snowflake on AWS, integrating transactional PostgreSQL sources into governed analytical data marts (Single Source of Truth).',
        pt: 'Desenvolvi e implantei pipelines ELT modulares no Snowflake sobre AWS, integrando bases transacionais PostgreSQL em data marts analíticos governados (Single Source of Truth).',
      },
      {
        en: 'Engineered dbt and SQL transformation layers (Staging, Intermediate, and Marts / Medallion, incremental models, SCD Type 2) with automated Data Quality tests that reduced schema discrepancies in production.',
        pt: 'Construí camadas de transformação em dbt e SQL (Staging, Intermediate e Marts / Medallion, modelos incrementais e SCD Type 2) com testes automatizados de Data Quality, reduzindo discrepâncias de schema em produção.',
      },
      {
        en: 'Orchestrated batch analytical workflows with Apache Airflow and VTOM under strict SLAs, and applied Snowflake FinOps (clustering keys, warehouse sizing, SQL tuning) to lower compute spend and query latency.',
        pt: 'Orquestrei fluxos em lote com Apache Airflow e VTOM sob SLAs rigorosos e apliquei FinOps no Snowflake (clustering keys, warehouse sizing e tuning SQL) reduzindo consumo computacional e latência.',
      },
      {
        en: 'Standardized end-to-end Data Lineage, automated documentation, and GitLab CI pipelines, leveraging AI-assisted engineering (Claude Code) to accelerate model refactoring and testing.',
        pt: 'Padronizei Data Lineage ponta a ponta, documentação automatizada e esteiras no GitLab CI, utilizando engenharia assistida por IA (Claude Code) para acelerar refatorações e testes.',
      },
    ],
  },
  {
    id: 'pulse',
    company: 'Pulse — Grupo Mateus',
    companyContext: {
      en: "Tech hub of one of Brazil's largest retail ecosystems (200+ stores)",
      pt: 'Hub de tecnologia de um dos maiores ecossistemas varejistas do Brasil (200+ lojas)',
    },
    role: { en: 'Database Analyst', pt: 'Analista de Banco de Dados' },
    period: { en: 'May 2026 – Aug 2026', pt: 'Mai 2026 – Ago 2026' },
    location: 'São Luís, MA',
    stack: ['PostgreSQL', 'Microsoft SQL Server', 'T-SQL', 'Docker', 'HAProxy', 'PgBouncer', 'Azure SQL', 'LGPD'],
    bullets: [
      {
        en: 'Architected and deployed containerized connection pooling (Docker, HAProxy, PgBouncer) across 200+ retail stores, sustaining 99.99%+ continuous uptime and eliminating connection exhaustion during peak traffic.',
        pt: 'Arquitetei e implantei connection pooling conteinerizado (Docker, HAProxy e PgBouncer) para mais de 200 lojas, sustentando 99,99%+ de uptime contínuo e eliminando esgotamento de conexões em picos.',
      },
      {
        en: 'Analyzed and tuned complex execution plans on PostgreSQL and SQL Server, resolving critical I/O bottlenecks for high-throughput OLTP workloads and automating T-SQL maintenance and health checks.',
        pt: 'Otimizei planos de execução complexos no PostgreSQL e SQL Server, resolvendo gargalos críticos de I/O em cargas OLTP e automatizando rotinas de manutenção e health checks em T-SQL.',
      },
      {
        en: 'Integrated on-premises relational databases with Azure SQL Database under LGPD privacy and strict access-control governance.',
        pt: 'Integrei instâncias relacionais on-premises com Azure SQL Database sob controles de acesso e conformidade com a LGPD.',
      },
    ],
  },
  {
    id: 'ambev',
    company: 'Cervejaria Ambev (AB InBev)',
    companyContext: {
      en: "AB InBev's Brazilian operation — Supply Chain & Logistics",
      pt: 'Operação brasileira da AB InBev — Logística e Supply Chain',
    },
    role: { en: 'Data Analyst (Intern)', pt: 'Analista de Dados (Estágio)' },
    period: { en: 'Aug 2025 – Apr 2026', pt: 'Ago 2025 – Abr 2026' },
    location: 'São Luís, MA',
    stack: ['Python (Pandas, NumPy)', 'Advanced SQL', 'SAP ERP', 'Looker Studio', 'Power BI', 'Google Apps Script'],
    bullets: [
      {
        en: 'Engineered automated Python (Pandas, NumPy) ETL pipelines for high-volume SAP ERP logistics datasets, cutting manual processing time by 90% (from 10 minutes to 1 minute per cycle).',
        pt: 'Desenvolvi pipelines ETL automatizados em Python (Pandas, NumPy) para bases logísticas volumosas do SAP ERP, reduzindo o tempo manual em 90% (de 10 minutos para 1 minuto por ciclo).',
      },
      {
        en: 'Modeled supply chain KPIs in advanced SQL with rigorous data cleaning to achieve 100% reporting accuracy, built internal automation tools (+40% warehouse data-entry speed), and delivered near-real-time Looker Studio & Power BI dashboards.',
        pt: 'Modelei KPIs de supply chain em SQL avançado com higienização rigorosa atingindo 100% de precisão, criei ferramentas internas (+40% velocidade no armazém) e dashboards executivos no Looker Studio e Power BI.',
      },
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Universidade Federal do Maranhão (UFMA)',
    degree: {
      en: 'Bachelor of Engineering (B.E.), Computer Engineering',
      pt: 'Bacharelado em Engenharia da Computação',
    },
    period: {
      en: 'Completed Dec 2026 (Graduation Ceremony Feb 2027)',
      pt: 'Concluído em Dez 2026 (Colação em Fev 2027)',
    },
  },
  {
    institution: 'Universidade Federal do Maranhão (UFMA)',
    degree: {
      en: 'Bachelor of Science (B.S.), Interdisciplinary Science & Technology',
      pt: 'Bacharelado Interdisciplinar em Ciência e Tecnologia',
    },
    period: {
      en: 'Completed Dec 2025',
      pt: 'Concluído em Dez 2025',
    },
  },
];

// A1 Confirmed: Balanced & Discreet Consulting / Advisory section
export const CONSULTING_OFFERS: ConsultingOffer[] = [
  {
    id: 'audit',
    tag: { en: 'DIAGNOSTIC • FIXED SCOPE', pt: 'DIAGNÓSTICO • ESCOPO FECHADO' },
    title: {
      en: 'Data Stack, SQL & FinOps Audit',
      pt: 'Auditoria de Dados, SQL & FinOps',
    },
    outcome: {
      en: 'Identify slow queries, broken lineage, missing quality tests, and avoidable cloud compute spend before scaling your analytics layer.',
      pt: 'Identifique queries lentas, falhas de qualidade, linhagem quebrada e desperdício de computação em nuvem antes de escalar sua camada analítica.',
    },
    deliverables: [
      {
        en: 'Execution plan & indexing review (PostgreSQL, SQL Server, or Snowflake)',
        pt: 'Revisão de planos de execução e índices (PostgreSQL, SQL Server ou Snowflake)',
      },
      {
        en: 'dbt project structure, incremental strategy & Data Quality coverage audit',
        pt: 'Avaliação de estrutura dbt, modelos incrementais e cobertura de Data Quality',
      },
      {
        en: 'Prioritized technical roadmap with quick wins for cost & latency',
        pt: 'Plano de ação priorizado com ganhos rápidos de custo e latência',
      },
    ],
    proofLink: {
      label: { en: 'See SQL & Warehouse Case', pt: 'Ver Case de Data Warehouse' },
      caseId: 'sql-medallion-dw',
    },
    mailtoSubject: {
      en: 'Data Stack & SQL Audit — Scoping Inquiry',
      pt: 'Auditoria de Dados, SQL & FinOps — Conversa Inicial',
    },
  },
  {
    id: 'elt-build',
    tag: { en: 'IMPLEMENTATION • END-TO-END', pt: 'IMPLEMENTAÇÃO • PONTA A PONTA' },
    title: {
      en: 'ELT Pipelines & Analytics Engineering',
      pt: 'Pipelines ELT & Engenharia Analítica',
    },
    outcome: {
      en: 'Replace fragile spreadsheets and manual scripts with automated, tested pipelines delivering a Single Source of Truth for BI and decision-makers.',
      pt: 'Substitua planilhas frágeis e scripts manuais por pipelines automatizados e testados que entregam uma Fonte Única da Verdade para BI e gestão.',
    },
    deliverables: [
      {
        en: 'Resilient API, ERP, or relational ingestion into Snowflake, BigQuery, or PostgreSQL',
        pt: 'Ingestão resiliente de APIs, ERPs ou bancos para Snowflake, BigQuery ou PostgreSQL',
      },
      {
        en: 'Medallion & Kimball Star Schema transformations in dbt with automated tests',
        pt: 'Transformações Medallion & Star Schema em dbt com testes automatizados',
      },
      {
        en: 'Airflow orchestration, Docker reproducibility & CI/CD handover docs',
        pt: 'Orquestração Airflow, reprodutibilidade em Docker e documentação de handover',
      },
    ],
    proofLink: {
      label: { en: 'See E-Commerce MDS Case', pt: 'Ver Case Modern Data Stack' },
      caseId: 'ecommerce-mds',
    },
    mailtoSubject: {
      en: 'ELT Pipeline / Analytics Engineering — Project Inquiry',
      pt: 'Pipeline ELT / Engenharia Analítica — Escopo de Projeto',
    },
  },
  {
    id: 'reliability-bi',
    tag: { en: 'RELIABILITY & AUTOMATION', pt: 'CONFIABILIDADE & AUTOMAÇÃO' },
    title: {
      en: 'PostgreSQL Reliability, Automation & BI',
      pt: 'Alta Disponibilidade PostgreSQL, Automação & BI',
    },
    outcome: {
      en: 'Eliminate database connection bottlenecks, automate repetitive operational reporting, and connect clean marts to executive dashboards.',
      pt: 'Elimine gargalos de conexão em banco de dados, automatize rotinas operacionais repetitivas e conecte marts limpos a dashboards executivos.',
    },
    deliverables: [
      {
        en: 'Containerized connection pooling & HA architecture (Docker, HAProxy, PgBouncer)',
        pt: 'Connection pooling conteinerizado e alta disponibilidade (Docker, HAProxy, PgBouncer)',
      },
      {
        en: 'Python ETL & operational workflow automation cutting manual cycles',
        pt: 'Automação de fluxos e ETL em Python reduzindo trabalho manual',
      },
      {
        en: 'Executive BI foundations in Power BI, Looker Studio, or Metabase',
        pt: 'Painéis executivos confiáveis em Power BI, Looker Studio ou Metabase',
      },
    ],
    proofLink: {
      label: { en: 'See PostgreSQL HA Chaos Lab', pt: 'Ver Case PostgreSQL HA' },
      caseId: 'postgres-ha-chaos',
    },
    mailtoSubject: {
      en: 'Database Reliability / Automation — Project Inquiry',
      pt: 'Confiabilidade PostgreSQL / Automação — Conversa Inicial',
    },
  },
];

export const CONSULTING_PROCESS = [
  {
    step: '01',
    title: { en: 'Discovery & Scoping', pt: 'Diagnóstico & Escopo' },
    detail: {
      en: 'Review your data sources, SLAs, and constraints with read-only inspection and clear milestones before any code is written.',
      pt: 'Levantamento de fontes, SLAs e restrições técnicas com diagnóstico claro e entregas definidas antes de iniciar o código.',
    },
  },
  {
    step: '02',
    title: { en: 'Isolated Build & Automated QA', pt: 'Desenvolvimento Isolado & QA' },
    detail: {
      en: 'Develop in versioned staging environments with Docker/Git, automated data quality assertions, and transparent weekly checkpoints.',
      pt: 'Implementação em ambiente isolado e versionado (Docker/Git) com testes automatizados de qualidade e checkpoints semanais.',
    },
  },
  {
    step: '03',
    title: { en: 'Zero-Downtime Handover', pt: 'Entrega & Autonomia do Time' },
    detail: {
      en: 'Deploy safely with CI/CD checks, clear architecture diagrams, runbooks, and full ownership transferred cleanly to your team.',
      pt: 'Deploy seguro com CI/CD, diagramas de arquitetura, documentação operacional e autonomia total para sua equipe manter.',
    },
  },
];

// R05: Evidence-backed stack groups (Zero orphan skills)
export const STACK_GROUPS = [
  {
    title: { en: 'Data Engineering & Modeling', pt: 'Engenharia de Dados & Modelagem' },
    evidence: { en: 'Bomzai • E-Commerce MDS • SQL Server DW', pt: 'Bomzai • E-Commerce MDS • SQL Server DW' },
    items: ['dbt Core', 'Apache Airflow', 'Medallion Architecture', 'Kimball Star Schema', 'SCD Type 2', 'Data Quality', 'Data Lineage', 'ELT / ETL'],
  },
  {
    title: { en: 'Cloud, Warehouses & IaC', pt: 'Cloud, Warehouses & IaC' },
    evidence: { en: 'Bomzai • Pulse • GCP MovieLens • Oceanix', pt: 'Bomzai • Pulse • GCP MovieLens • Oceanix' },
    items: ['Snowflake (FinOps)', 'AWS', 'Microsoft Azure (ADLS Gen2 / Azure SQL)', 'Google Cloud (BigQuery / GCS)', 'Terraform (IaC)'],
  },
  {
    title: { en: 'Databases & Reliability (HA)', pt: 'Bancos de Dados & Alta Disponibilidade' },
    evidence: { en: 'Pulse (200+ stores) • PostgreSQL HA Lab • VIGITEL', pt: 'Pulse (200+ lojas) • PostgreSQL HA Lab • VIGITEL' },
    items: ['PostgreSQL (16/18)', 'Microsoft SQL Server', 'T-SQL', 'Query Tuning', 'Patroni & etcd (Raft)', 'HAProxy & PgBouncer', 'MongoDB'],
  },
  {
    title: { en: 'Languages, DevOps & BI', pt: 'Linguagens, DevOps & BI' },
    evidence: { en: 'Bomzai • Ambev • VIGITEL CI/CD', pt: 'Bomzai • Ambev • VIGITEL CI/CD' },
    items: ['SQL (Advanced)', 'Python (Pandas, NumPy, FastAPI)', 'Docker & Compose', 'GitLab CI & GitHub Actions', 'VTOM', 'Power BI / Looker Studio / Metabase'],
  },
];

// R03: Clearly separated complementary exploration (never tied to Bomzai)
export const COMPLEMENTARY_EXPLORATION = {
  title: { en: 'Continuous Exploration & Additional Familiarity', pt: 'Exploração Contínua & Conhecimentos Complementares' },
  note: {
    en: 'Hands-on study and personal project experience (Oceanix PySpark transformations & Lakehouse architecture exploration — distinct from current employer production stack):',
    pt: 'Estudos práticos e uso em projetos pessoais (transformações PySpark no Oceanix e exploração de arquiteturas Lakehouse — separados da stack atual na Bomzai):',
  },
  items: ['Apache Spark / PySpark', 'Databricks', 'Delta Lake'],
};

export const SUPPORTING_PROJECTS = [
  {
    repo: 'freelascope-ai',
    title: 'FreelaScope AI',
    badge: { en: 'Product & Freelance Tooling', pt: 'Produto & Ferramenta Freelance' },
    description: {
      en: 'AI-assisted scope & budget calculator generating deterministic WBS estimates (+20% buffer), real-time USD-BRL FX, and zero-framework anti-XSS Vanilla JS.',
      pt: 'Calculadora inteligente de escopo e orçamento com decomposição WBS via IA, cálculo determinístico (+20% margem), câmbio USD-BRL real-time e Vanilla JS anti-XSS.',
    },
    stack: ['JavaScript', 'AI WBS', 'Real-Time FX', 'Anti-XSS'],
    url: 'https://github.com/KevenGustavo/freelascope-ai',
  },
  {
    repo: 'Desafio_Lighthouse',
    title: 'Indicium Lighthouse Analytics & ML',
    badge: { en: 'Analytics & Applied ML', pt: 'Analytics & ML Aplicado' },
    description: {
      en: 'End-to-end maritime retail analytics case: Python cleaning, SQL business modeling, demand forecasting, product recommendation system, and Docker.',
      pt: 'Case completo de dados e IA (LH Nautical): higienização em Python, modelagem de negócio em SQL, previsão de demanda, recomendação e Docker.',
    },
    stack: ['Python', 'SQL', 'Forecasting', 'Docker'],
    url: 'https://github.com/KevenGustavo/Desafio_Lighthouse',
  },
  {
    repo: 'SGBP',
    title: 'SGBP — Asset Management ERP',
    badge: { en: 'Full-Stack Delivery (UFMA)', pt: 'Entrega Real (UFMA)' },
    description: {
      en: 'Asset lifecycle ERP built for UFMA Computer Engineering coordination with immutable audit trails, KPI dashboards, PDF reports, PostgreSQL, and Docker.',
      pt: 'ERP patrimonial desenvolvido para a coordenação de Eng. da Computação (UFMA) com trilha de auditoria imutável, dashboards KPI, PDFs, PostgreSQL e Docker.',
    },
    stack: ['Laravel 12', 'PostgreSQL', 'Audit Trail', 'Docker'],
    url: 'https://github.com/KevenGustavo/SGBP',
  },
];
