import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTFOLIO_DIR = path.resolve(__dirname, '..');
const EXPLORER_DIR = path.resolve(PORTFOLIO_DIR, '..');
const PREVIEWS_DIR = path.join(PORTFOLIO_DIR, 'src', 'assets', 'previews');
const DOCS_CARDS_DIR = path.join(EXPLORER_DIR, 'docs', 'portfolio-cards');
const PUBLIC_CARDS_DIR = path.join(PORTFOLIO_DIR, 'public', 'cards');
const TMP_HTML_DIR =
  '/home/keven/.orca/chat-scratch/d7f39c0fa7c2e523c2575c3cc615e514/cards-build';

const CHROME_BIN = '/usr/bin/google-chrome';

fs.mkdirSync(DOCS_CARDS_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_CARDS_DIR, { recursive: true });
fs.mkdirSync(TMP_HTML_DIR, { recursive: true });

function dataUri(filename) {
  const full = path.join(PREVIEWS_DIR, filename);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/png;base64,${b64}`;
}

const imgEcommerce = dataUri('ecommerce-metabase.png');
const imgVigitel = dataUri('vigitel-live.png');
const imgMovieLens = dataUri('movielens-metabase.png');

const BASE_CSS = `
  @page {
    size: 13.3333in 7.5in;
    margin: 0;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  :root {
    --bg: #F4F1EA;
    --surface: #FBF9F5;
    --subtle: #EAE5DA;
    --border: rgba(23, 22, 20, 0.14);
    --border-strong: rgba(23, 22, 20, 0.30);
    --ink: #171614;
    --muted: #4F4B44;
    --faint: #645E55;
    --accent: #B53D24;
    --accent-soft: rgba(181, 61, 36, 0.085);
    --accent-border: rgba(181, 61, 36, 0.34);
    --pine: #1B5E4B;
    --pine-soft: #E8F1ED;
    --pine-border: rgba(27, 94, 75, 0.32);
    --font-serif: 'Instrument Serif', Georgia, Cambria, serif;
    --font-sans: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --font-mono: 'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace;
  }

  html, body {
    margin: 0;
    padding: 0;
    width: 1280px;
    height: 719px;
    overflow: hidden;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  code {
    font-family: var(--font-mono);
    font-size: 0.9em;
    background: var(--subtle);
    padding: 1px 4px;
    border-radius: 2px;
    color: var(--ink);
  }

  .sheet {
    width: 1280px;
    height: 719px;
    padding: 32px 46px 26px;
    display: flex;
    flex-direction: column;
    background: var(--bg);
    page-break-inside: avoid;
    break-after: avoid;
  }

  /* Masthead */
  .masthead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 11px;
    border-bottom: 1px solid var(--border-strong);
    font-family: var(--font-mono);
    font-size: 11.2px;
    letter-spacing: 0.04em;
    color: var(--faint);
    flex-shrink: 0;
  }

  .masthead-left {
    display: flex;
    align-items: center;
    gap: 8px;
    text-transform: uppercase;
    font-weight: 500;
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
    display: inline-block;
    flex-shrink: 0;
  }

  .masthead-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .masthead-right strong {
    color: var(--ink);
    font-weight: 600;
  }

  .masthead-link {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-underline-offset: 3px;
  }

  /* Hero Row */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.48fr) minmax(0, 0.92fr);
    gap: 30px;
    align-items: end;
    padding: 18px 0 15px;
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
  }

  .hero-title {
    margin: 0 0 8px;
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: 46px;
    line-height: 1.02;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .hero-title em {
    font-style: italic;
    color: var(--accent);
  }

  .hero-lead {
    margin: 0;
    font-size: 13.6px;
    line-height: 1.5;
    color: var(--muted);
    max-width: 660px;
  }

  .metric-ledger {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-left: 1px solid var(--border-strong);
    padding-left: 20px;
    gap: 14px;
    align-self: stretch;
    align-content: center;
  }

  .metric {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .metric-val {
    font-family: var(--font-serif);
    font-size: 27px;
    line-height: 1.0;
    color: var(--ink);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .metric-val--pine {
    color: var(--pine);
  }

  .metric-lbl {
    font-family: var(--font-mono);
    font-size: 9.8px;
    line-height: 1.32;
    color: var(--faint);
  }

  /* Section eyebrow */
  .eyebrow {
    margin: 0 0 8px;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--faint);
  }

  /* 5-Stage Pipeline Strip */
  .arch-band {
    padding: 13px 0 13px;
    border-bottom: 1px solid var(--border);
    flex-shrink: 0;
  }

  .arch-grid {
    display: grid;
    grid-template-columns: minmax(0,1fr) 16px minmax(0,1fr) 16px minmax(0,1fr) 16px minmax(0,1fr) 16px minmax(0,1fr);
    align-items: stretch;
  }

  .stage {
    border: 1px solid var(--border);
    background: var(--surface);
    border-radius: 3px;
    padding: 9px 11px 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .stage--highlight {
    background: var(--pine-soft);
    border-color: var(--pine-border);
  }

  .stage-step {
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .stage--highlight .stage-step {
    color: var(--pine);
  }

  .stage-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.25;
  }

  .stage-detail {
    font-family: var(--font-mono);
    font-size: 9.7px;
    line-height: 1.35;
    color: var(--muted);
  }

  .stage-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--faint);
  }

  /* Main Content Spread (Cards 01-03) */
  .spread {
    flex: 1;
    display: grid;
    gap: 28px;
    padding: 18px 0 14px;
    min-height: 0;
    align-items: start;
  }

  .spread--01 {
    grid-template-columns: minmax(0, 1.24fr) minmax(0, 0.76fr);
  }

  .spread--50 {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  .notes {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .note {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 10px;
    padding-top: 11px;
    border-top: 1px solid var(--border);
  }

  .note:first-of-type {
    border-top: 1px solid var(--border-strong);
  }

  .note-num {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    color: var(--accent);
    padding-top: 2px;
  }

  .note h3 {
    margin: 0 0 3px;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--ink);
  }

  .note p {
    margin: 0;
    font-size: 12.15px;
    line-height: 1.48;
    color: var(--muted);
  }

  /* Framed Dashboard Plate */
  .plate {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .plate-frame {
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    background: #0B1117;
    overflow: hidden;
  }

  .plate-frame img {
    display: block;
    width: 100%;
    max-height: 266px;
    height: auto;
    object-fit: contain;
  }

  .plate-cap {
    font-family: var(--font-mono);
    font-size: 9.8px;
    letter-spacing: 0.03em;
    color: var(--faint);
    text-transform: uppercase;
  }

  /* Swiss Ledger Table (Cards 02-03) */
  .ledger-wrap {
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    background: var(--surface);
    overflow: hidden;
  }

  .ledger-head {
    padding: 9px 14px;
    background: var(--subtle);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink);
  }

  .ledger-badge {
    font-size: 9.5px;
    color: var(--pine);
    font-weight: 600;
  }

  table.ledger {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--font-mono);
    font-size: 10.6px;
    font-variant-numeric: tabular-nums;
  }

  table.ledger th {
    text-align: left;
    padding: 9px 12px;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--faint);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }

  table.ledger td {
    padding: 11px 12px;
    color: var(--muted);
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
    line-height: 1.35;
  }

  table.ledger tbody tr:last-child td {
    border-bottom: 0;
  }

  table.ledger td.col-key {
    color: var(--ink);
    font-weight: 600;
    white-space: nowrap;
  }

  table.ledger td.col-status {
    font-weight: 600;
    font-size: 9.8px;
    letter-spacing: 0.02em;
    white-space: nowrap;
    color: var(--ink);
  }

  table.ledger tr.row-accent {
    background: var(--accent-soft);
  }
  table.ledger tr.row-accent td.col-status {
    color: var(--accent);
  }

  table.ledger tr.row-pine {
    background: var(--pine-soft);
  }
  table.ledger tr.row-pine td.col-status {
    color: var(--pine);
  }

  table.ledger td.status-pine {
    color: var(--pine);
    font-weight: 600;
  }

  .ledger-foot {
    padding: 9px 14px;
    border-top: 1px solid var(--border);
    background: var(--bg);
    font-family: var(--font-mono);
    font-size: 9.7px;
    color: var(--faint);
  }

  /* 3-Column Editorial Index (Card 04) */
  .trio {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 18px 0 14px;
    min-height: 0;
  }

  .trio-col {
    display: flex;
    flex-direction: column;
    padding: 0 22px;
    border-right: 1px solid var(--border);
    min-width: 0;
  }

  .trio-col:first-child {
    padding-left: 0;
  }

  .trio-col:last-child {
    padding-right: 0;
    border-right: 0;
  }

  .trio-kicker {
    font-family: var(--font-mono);
    font-size: 9.7px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0 0 4px;
  }

  .trio-kicker--pine {
    color: var(--pine);
  }

  .trio-title {
    margin: 0 0 10px;
    font-family: var(--font-serif);
    font-weight: 400;
    font-size: 23px;
    line-height: 1.08;
    color: var(--ink);
  }

  .trio-visual {
    height: 184px;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    overflow: hidden;
    background: #FFFFFF;
    margin-bottom: 13px;
    flex-shrink: 0;
  }

  .trio-visual img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
  }

  .trio-visual--contain {
    background: #061721;
  }

  .trio-visual--contain img {
    object-fit: contain;
    object-position: center;
  }

  .mini-arch {
    height: 184px;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    background: var(--surface);
    padding: 15px 14px;
    margin-bottom: 13px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex-shrink: 0;
  }

  .mini-arch-row {
    display: grid;
    grid-template-columns: 74px 14px minmax(0, 1fr);
    align-items: center;
    font-family: var(--font-mono);
    font-size: 9.6px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--border);
  }

  .mini-arch-row:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }

  .mini-arch-tag {
    font-weight: 600;
    color: var(--pine);
    text-transform: uppercase;
    font-size: 9px;
    letter-spacing: 0.04em;
  }

  .mini-arch-arrow {
    color: var(--faint);
    text-align: center;
  }

  .mini-arch-val {
    color: var(--ink);
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .trio-list {
    margin: 0 0 12px;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .trio-list li {
    position: relative;
    padding-left: 13px;
    font-size: 11.75px;
    line-height: 1.44;
    color: var(--muted);
  }

  .trio-list li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 7px;
    width: 5px;
    height: 1px;
    background: var(--accent);
  }

  .trio-list li strong {
    color: var(--ink);
    font-weight: 600;
  }

  .trio-meta {
    margin-top: auto;
    padding-top: 9px;
    border-top: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .trio-stack {
    font-family: var(--font-mono);
    font-size: 9.7px;
    color: var(--faint);
    line-height: 1.35;
  }

  .trio-links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    color: var(--ink);
  }

  .trio-links a {
    text-decoration: underline;
    text-decoration-color: var(--accent-border);
    text-underline-offset: 3px;
  }

  .trio-links a.link-pine {
    color: var(--pine);
    text-decoration-color: var(--pine-border);
  }

  /* Footer */
  .footer {
    margin-top: auto;
    padding-top: 11px;
    border-top: 1px solid var(--border-strong);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    font-family: var(--font-mono);
    font-size: 10px;
    flex-shrink: 0;
  }

  .footer-stack {
    color: var(--faint);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .footer-links {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-shrink: 0;
  }

  .footer-links a {
    color: var(--ink);
    font-weight: 500;
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-underline-offset: 3px;
    white-space: nowrap;
  }

  .footer-links a.primary-link {
    color: var(--accent);
    text-decoration-color: var(--accent-border);
    font-weight: 600;
  }
`;

function wrapDoc(title, bodyHtml) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <style>${BASE_CSS}</style>
</head>
<body>
  <main class="sheet">
    ${bodyHtml}
  </main>
</body>
</html>`;
}

function masthead(briefNum, category) {
  return `
    <header class="masthead">
      <div class="masthead-left">
        <span class="dot"></span>
        <span>Brief ${briefNum} / 04 · ${category}</span>
      </div>
      <div class="masthead-right">
        <strong>Keven Gomes</strong>
        <span>· Data Engineer ·</span>
        <a class="masthead-link" href="https://kevengustavo.github.io">kevengustavo.github.io</a>
      </div>
    </header>
  `;
}

function archBand(label, stages) {
  const parts = stages
    .map(
      (s, i) => `
      <div class="stage${s.highlight ? ' stage--highlight' : ''}">
        <span class="stage-step">${s.step}</span>
        <span class="stage-name">${s.name}</span>
        <span class="stage-detail">${s.detail}</span>
      </div>
      ${i < stages.length - 1 ? '<span class="stage-arrow">→</span>' : ''}
    `,
    )
    .join('');
  return `
    <section class="arch-band">
      <p class="eyebrow">${label}</p>
      <div class="arch-grid">${parts}</div>
    </section>
  `;
}

function footer(stackText, repoUrl, repoLabel) {
  return `
    <footer class="footer">
      <span class="footer-stack">${stackText}</span>
      <div class="footer-links">
        ${repoUrl ? `<a class="primary-link" href="${repoUrl}">${repoLabel} ↗</a>` : ''}
        <a href="https://kevengustavo.github.io">kevengustavo.github.io ↗</a>
      </div>
    </footer>
  `;
}

const cards = [
  {
    filename: '01-ecommerce-modern-data-stack.pdf',
    title: 'E-Commerce Modern Data Stack — Case Brief',
    html: wrapDoc(
      'E-Commerce Modern Data Stack — Keven Gomes',
      `
      ${masthead('01', 'Pipelines & BI · ELT')}
      <section class="hero">
        <div>
          <h1 class="hero-title">E-Commerce <em>Modern Data Stack</em></h1>
          <p class="hero-lead">Online orders sit in MongoDB as nested JSON arrays. Querying them directly doubles revenue totals and chokes Airflow memory. This pipeline unpacks every item into a PostgreSQL Star Schema, blocks bad runs with dbt tests, and feeds Metabase.</p>
        </div>
        <div class="metric-ledger">
          <div class="metric">
            <strong class="metric-val metric-val--pine">Zero XCom</strong>
            <span class="metric-lbl">Atomic Python batch load</span>
          </div>
          <div class="metric">
            <strong class="metric-val">MD5 Keys</strong>
            <span class="metric-lbl">Stable item-level grain</span>
          </div>
          <div class="metric">
            <strong class="metric-val metric-val--pine">DAG Gates</strong>
            <span class="metric-lbl">dbt tests block bad BI</span>
          </div>
        </div>
      </section>
      ${archBand('Pipeline Architecture · End-to-End ELT', [
        { step: '01 · Source', name: 'MongoDB', detail: 'Nested JSON orders' },
        { step: '02 · Raw', name: 'Python + PG', detail: 'execute_values batch' },
        { step: '03 · Clean', name: 'dbt Silver', detail: 'WITH ORDINALITY + MD5' },
        { step: '04 · Marts', name: 'Star Schema', detail: 'Revenue, AOV & cities' },
        { step: '05 · Check', name: 'Cosmos + BI', detail: 'Airflow gates & Metabase', highlight: true },
      ])}
      <section class="spread spread--01">
        <div class="notes">
          <p class="eyebrow" style="margin-bottom: -4px;">Engineering Decisions</p>
          <article class="note">
            <span class="note-num">01</span>
            <div>
              <h3>Atomic loading, no XCom bloat</h3>
              <p>Extraction and Bronze loading run inside one Python TaskFlow step with <code>psycopg2.extras.execute_values</code>, keeping large payloads out of Airflow metadata memory.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">02</span>
            <div>
              <h3>Exact grain from nested arrays</h3>
              <p>dbt Silver flattens item arrays via PostgreSQL <code>WITH ORDINALITY</code> and builds deterministic MD5 keys so reruns never drift or double-count orders.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">03</span>
            <div>
              <h3>Automated stops before dashboards</h3>
              <p>Astronomer Cosmos turns dbt models and <code>schema.yml</code> tests into native Airflow tasks, plus custom macros isolate Silver and Gold schemas cleanly.</p>
            </div>
          </article>
        </div>
        <figure class="plate" style="margin: 0;">
          <p class="eyebrow" style="margin-bottom: 2px;">Verified BI Output</p>
          <div class="plate-frame">
            <img src="${imgEcommerce}" alt="Metabase dashboard showing net revenue and order counts from gold marts" />
          </div>
          <figcaption class="plate-cap">Metabase on Gold marts · 800,916.62 net revenue · 656 modeled orders</figcaption>
        </figure>
      </section>
      ${footer(
        'Python · MongoDB · PostgreSQL · Apache Airflow · Astronomer Cosmos · dbt Core · Metabase · Docker',
        'https://github.com/KevenGustavo/mds-mongodb-dbt-project',
        'github.com/KevenGustavo/mds-mongodb-dbt-project',
      )}
      `,
    ),
  },
  {
    filename: '02-postgresql-ha-chaos-lab.pdf',
    title: 'PostgreSQL 16 HA & Chaos Lab — Case Brief',
    html: wrapDoc(
      'PostgreSQL 16 HA & Chaos Lab — Keven Gomes',
      `
      ${masthead('02', 'Databases & Uptime · SRE')}
      <section class="hero">
        <div>
          <h1 class="hero-title">PostgreSQL 16 <em>HA &amp; Chaos Lab</em></h1>
          <p class="hero-lead">A single database server is a single point of failure, and a 2-node cluster freezes if one host dies. This 3-node PostgreSQL 16 cluster uses Patroni, etcd, and HAProxy — tested by killing the active leader mid-write to prove zero lost rows and automatic recovery.</p>
        </div>
        <div class="metric-ledger">
          <div class="metric">
            <strong class="metric-val metric-val--pine">RPO = 0</strong>
            <span class="metric-lbl">Zero committed rows lost</span>
          </div>
          <div class="metric">
            <strong class="metric-val">26.08s</strong>
            <span class="metric-lbl">End-to-end auto-failover</span>
          </div>
          <div class="metric">
            <strong class="metric-val">3 Nodes</strong>
            <span class="metric-lbl">Raft quorum · N/2 + 1</span>
          </div>
        </div>
      </section>
      ${archBand('Cluster Topology & Chaos Test Flow', [
        { step: '01 · Load', name: 'Python SRE', detail: 'Writes + docker kill' },
        { step: '02 · Route', name: 'HAProxy L4/L7', detail: 'Patroni HTTP checks' },
        { step: '03 · Vote', name: '3-Node etcd', detail: 'Raft quorum & TTL lease' },
        { step: '04 · Elect', name: 'Patroni', detail: 'Fencing & promotion' },
        { step: '05 · Rejoin', name: 'PostgreSQL 16', detail: 'pg_rewind WAL sync', highlight: true },
      ])}
      <section class="spread spread--50">
        <div class="notes">
          <p class="eyebrow" style="margin-bottom: -4px;">Engineering Decisions</p>
          <article class="note">
            <span class="note-num">01</span>
            <div>
              <h3>Why 3 nodes instead of 2</h3>
              <p>Quorum requires <code>N/2 + 1 = 2</code>. Losing one host in a 2-node setup halts writes to avoid split-brain; with 3 nodes, majority survives and elects a new primary safely.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">02</span>
            <div>
              <h3>Tested under real write traffic</h3>
              <p>A multithreaded Python harness continuously commits tracked transactions while firing an unannounced <code>docker kill</code> on the active leader, then checks exact row counts.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">03</span>
            <div>
              <h3>Self-healing rejoin via pg_rewind</h3>
              <p>When the killed server comes back online, Patroni reconciles WAL timeline divergence automatically and demotes it into a clean streaming replica.</p>
            </div>
          </article>
        </div>
        <div class="ledger-wrap">
          <div class="ledger-head">
            <span>Measured Failover Log</span>
            <span class="ledger-badge">● Verified Run</span>
          </div>
          <table class="ledger">
            <thead>
              <tr>
                <th>Time</th>
                <th>Event</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="row-accent">
                <td class="col-key">T+0.00s</td>
                <td><code>docker kill</code> on active primary</td>
                <td class="col-status">WRITES PAUSED</td>
              </tr>
              <tr>
                <td class="col-key">T+~10s</td>
                <td>etcd TTL leader lease expires</td>
                <td class="col-status">ELECTION OPEN</td>
              </tr>
              <tr>
                <td class="col-key">T+~18s</td>
                <td>Patroni promotes standby (top LSN)</td>
                <td class="col-status">NEW PRIMARY</td>
              </tr>
              <tr class="row-pine">
                <td class="col-key">T+26.08s</td>
                <td>HAProxy L7 reroutes traffic</td>
                <td class="col-status">RPO = 0 · LIVE</td>
              </tr>
              <tr>
                <td class="col-key">Rejoin</td>
                <td>Killed host restarts + <code>pg_rewind</code></td>
                <td class="col-status status-pine">REPLICA SYNCED</td>
              </tr>
            </tbody>
          </table>
          <div class="ledger-foot">Reproducible locally with one <code>docker compose up</code> + Python chaos test suite.</div>
        </div>
      </section>
      ${footer(
        'PostgreSQL 16 · Patroni · etcd (Raft) · HAProxy · Docker Compose · Python · Chaos Testing · Linux',
        'https://github.com/KevenGustavo/postgres-ha-auto-failover-lab',
        'github.com/KevenGustavo/postgres-ha-auto-failover-lab',
      )}
      `,
    ),
  },
  {
    filename: '03-sql-server-medallion-dw.pdf',
    title: 'SQL Server Medallion Data Warehouse — Case Brief',
    html: wrapDoc(
      'SQL Server Medallion Data Warehouse — Keven Gomes',
      `
      ${masthead('03', 'Data Warehousing · Kimball')}
      <section class="hero">
        <div>
          <h1 class="hero-title">SQL Server <em>Medallion DW</em></h1>
          <p class="hero-lead">Separate CRM and ERP exports carry duplicate keys and customer records that change over time. This SQL Server 2022 warehouse keeps raw files untouched in Bronze, tracks history in Silver with set-based T-SQL, and guards Gold Star Schema tables with automated SQL checks.</p>
        </div>
        <div class="metric-ledger">
          <div class="metric">
            <strong class="metric-val metric-val--pine">100%</strong>
            <span class="metric-lbl">Referential lookup integrity</span>
          </div>
          <div class="metric">
            <strong class="metric-val">SCD2</strong>
            <span class="metric-lbl">History via LEAD() intervals</span>
          </div>
          <div class="metric">
            <strong class="metric-val metric-val--pine">0</strong>
            <span class="metric-lbl">Accidental join fan-outs</span>
          </div>
        </div>
      </section>
      ${archBand('Medallion Warehouse Architecture · SQL Server 2022', [
        { step: '01 · Input', name: 'CRM + ERP', detail: 'Operational CSV feeds' },
        { step: '02 · Bronze', name: 'BULK INSERT', detail: 'Immutable audit staging' },
        { step: '03 · Silver', name: 'T-SQL Procs', detail: 'ROW_NUMBER + LEAD' },
        { step: '04 · Gold', name: 'Star Schema', detail: 'fact_sales & dims' },
        { step: '05 · QA', name: 'SQL Checks', detail: 'Uniqueness & fan-out', highlight: true },
      ])}
      <section class="spread spread--50">
        <div class="notes">
          <p class="eyebrow" style="margin-bottom: -4px;">Engineering Decisions</p>
          <article class="note">
            <span class="note-num">01</span>
            <div>
              <h3>Native speed, auditable raw layer</h3>
              <p>A Python (<code>pyodbc</code>) runner coordinates the layers while SQL Server executes native <code>BULK INSERT</code> into an immutable Bronze schema.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">02</span>
            <div>
              <h3>Set-based dedup &amp; SCD Type 2</h3>
              <p>T-SQL Window Functions (<code>ROW_NUMBER()</code> and <code>LEAD()</code>) drop duplicate source rows and build valid date ranges without slow row-by-row cursors.</p>
            </div>
          </article>
          <article class="note">
            <span class="note-num">03</span>
            <div>
              <h3>Surrogate keys &amp; automated QA</h3>
              <p>Gold exposes clean Kimball views (<code>fact_sales</code>, <code>dim_customers</code>, <code>dim_products</code>) shielded from upstream key drift, verified by SQL test scripts on every build.</p>
            </div>
          </article>
        </div>
        <div class="ledger-wrap">
          <div class="ledger-head">
            <span>Medallion Model &amp; Automated QA</span>
            <span class="ledger-badge">● All Gates Pass</span>
          </div>
          <table class="ledger">
            <thead>
              <tr>
                <th>Layer / Check</th>
                <th>Object</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="col-key">Bronze</td>
                <td>Immutable CRM + ERP staging</td>
                <td class="col-status">AUDITABLE</td>
              </tr>
              <tr>
                <td class="col-key">Silver</td>
                <td><code>ROW_NUMBER()</code> dedup + <code>LEAD()</code></td>
                <td class="col-status">SCD TYPE 2</td>
              </tr>
              <tr>
                <td class="col-key">Gold</td>
                <td><code>fact_sales</code>, <code>dim_customers</code>, <code>dim_products</code></td>
                <td class="col-status">STAR SCHEMA</td>
              </tr>
              <tr>
                <td class="col-key">QA Gate 01</td>
                <td>Surrogate key uniqueness</td>
                <td class="col-status status-pine">PASS · 100%</td>
              </tr>
              <tr class="row-pine">
                <td class="col-key">QA Gate 02</td>
                <td>Lookup integrity &amp; fan-out check</td>
                <td class="col-status">0 FAN-OUTS</td>
              </tr>
            </tbody>
          </table>
          <div class="ledger-foot">Includes Docker Compose, DDL/DML procedures, sample CSVs, and Python runner.</div>
        </div>
      </section>
      ${footer(
        'SQL Server 2022 · T-SQL · Window Functions · Stored Procedures · SCD Type 2 · Kimball · Python (pyodbc) · Docker',
        'https://github.com/KevenGustavo/data-warehouse-project',
        'github.com/KevenGustavo/data-warehouse-project',
      )}
      `,
    ),
  },
  {
    filename: '04-multi-cloud-data-platforms.pdf',
    title: 'Multi-Cloud & Full-Stack Data Platforms — Case Brief',
    html: wrapDoc(
      'Multi-Cloud & Full-Stack Data Platforms — Keven Gomes',
      `
      ${masthead('04', 'Cloud, IaC & Live App')}
      <section class="hero">
        <div>
          <h1 class="hero-title">Multi-Cloud &amp; <em>Full-Stack Platforms</em></h1>
          <p class="hero-lead">Three hands-on builds covering a live public health platform in production, serverless Google Cloud analytics on BigQuery, and an Azure data lake provisioned entirely with Terraform.</p>
        </div>
        <div class="metric-ledger">
          <div class="metric">
            <strong class="metric-val">3 Stacks</strong>
            <span class="metric-lbl">Live App · GCP · Azure</span>
          </div>
          <div class="metric">
            <strong class="metric-val metric-val--pine">5–15ms</strong>
            <span class="metric-lbl">Cached FastAPI latency</span>
          </div>
          <div class="metric">
            <strong class="metric-val metric-val--pine">83 Tests</strong>
            <span class="metric-lbl">CI/CD + security audit</span>
          </div>
        </div>
      </section>
      <section class="trio">
        <article class="trio-col">
          <p class="trio-kicker trio-kicker--pine">01 · Live App &amp; CI/CD</p>
          <h2 class="trio-title">VIGITEL Health Data Platform</h2>
          <div class="trio-visual">
            <img src="${imgVigitel}" alt="Live VIGITEL Health Data Platform dashboard" />
          </div>
          <ul class="trio-list">
            <li><strong>18-year</strong> public health series (2006–2024, 27 capitals) cleaned in PostgreSQL 18 (neutralizing <code>777/888/999</code> sentinel codes).</li>
            <li>Async <strong>FastAPI</strong> backend with HTTP edge caching keeping responses at <strong>5–15ms</strong>.</li>
            <li>GitHub Actions CI/CD running <strong>83 automated tests</strong> and security checks before deploy.</li>
          </ul>
          <div class="trio-meta">
            <span class="trio-stack">PostgreSQL 18 · FastAPI · Vue 3 · ECharts · GitHub Actions</span>
            <div class="trio-links">
              <a class="link-pine" href="https://vigitel-dashboard.vercel.app">Live app ↗</a>
              <a href="https://github.com/KevenGustavo/vigitel-dashboard">GitHub repo ↗</a>
            </div>
          </div>
        </article>

        <article class="trio-col">
          <p class="trio-kicker">02 · Google Cloud ELT</p>
          <h2 class="trio-title">GCP MovieLens Pipeline</h2>
          <div class="trio-visual trio-visual--contain">
            <img src="${imgMovieLens}" alt="MovieLens BigQuery Metabase dashboard" />
          </div>
          <ul class="trio-list">
            <li>Airflow DAGs land raw files into Google Cloud Storage (<strong>GCS</strong>) cleanly separated from warehouse compute.</li>
            <li>Dimensional SQL modeling runs directly inside <strong>BigQuery</strong> (<strong>2.04M</strong> ratings across <strong>105k</strong> movies).</li>
            <li>Automated SQL integrity checks validate keys before updating interactive <strong>Metabase</strong> dashboards.</li>
          </ul>
          <div class="trio-meta">
            <span class="trio-stack">BigQuery · GCS · Apache Airflow · Python · SQL · Metabase</span>
            <div class="trio-links">
              <a href="https://github.com/KevenGustavo/movie-analytics-pipeline">GitHub repo ↗</a>
            </div>
          </div>
        </article>

        <article class="trio-col">
          <p class="trio-kicker">03 · Azure IaC + Lake</p>
          <h2 class="trio-title">Oceanix Cloud Platform</h2>
          <div class="mini-arch">
            <div class="mini-arch-row">
              <span class="mini-arch-tag">Terraform</span>
              <span class="mini-arch-arrow">→</span>
              <span class="mini-arch-val">ADLS Gen2 (HNS)</span>
            </div>
            <div class="mini-arch-row">
              <span class="mini-arch-tag">APIs</span>
              <span class="mini-arch-arrow">→</span>
              <span class="mini-arch-val">Bronze/Silver Parquet</span>
            </div>
            <div class="mini-arch-row">
              <span class="mini-arch-tag">Airflow 3</span>
              <span class="mini-arch-arrow">→</span>
              <span class="mini-arch-val">Asset Event Join</span>
            </div>
            <div class="mini-arch-row">
              <span class="mini-arch-tag">Gold</span>
              <span class="mini-arch-arrow">→</span>
              <span class="mini-arch-val">Porto do Itaqui Delays</span>
            </div>
          </div>
          <ul class="trio-list">
            <li><strong>100% Terraform</strong>-provisioned Azure Resource Group and ADLS Gen2 Medallion containers (zero ClickOps).</li>
            <li>Event-driven <strong>Airflow 3 Assets</strong> wait until both maritime and weather APIs finish arriving before joining.</li>
            <li>Modular Python &amp; <strong>PySpark</strong> jobs output partitioned Parquet datasets ready for delay analysis.</li>
          </ul>
          <div class="trio-meta">
            <span class="trio-stack">Azure ADLS Gen2 · Terraform · Airflow 3 · PySpark · Docker</span>
            <div class="trio-links">
              <a href="https://github.com/KevenGustavo/oceanix-data-plataform">GitHub repo ↗</a>
            </div>
          </div>
        </article>
      </section>
      ${footer(
        'Google Cloud · Microsoft Azure · Terraform · PostgreSQL 18 · BigQuery · FastAPI · Airflow 3 · PySpark · Docker',
        'https://github.com/KevenGustavo',
        'github.com/KevenGustavo',
      )}
      `,
    ),
  },
];

for (const card of cards) {
  const htmlPath = path.join(TMP_HTML_DIR, card.filename.replace(/\.pdf$/, '.html'));
  const docsPdfPath = path.join(DOCS_CARDS_DIR, card.filename);
  const publicPdfPath = path.join(PUBLIC_CARDS_DIR, card.filename);

  fs.writeFileSync(htmlPath, card.html, 'utf8');

  execFileSync(
    CHROME_BIN,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--virtual-time-budget=8000',
      '--no-pdf-header-footer',
      `--print-to-pdf=${docsPdfPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'pipe' },
  );

  fs.copyFileSync(docsPdfPath, publicPdfPath);
  const sizeKb = (fs.statSync(docsPdfPath).size / 1024).toFixed(1);
  console.log(`[cards] Generated ${card.filename} (${sizeKb} KB)`);
}
