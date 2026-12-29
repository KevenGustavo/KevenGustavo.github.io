import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/github-snapshot.json');

const USERNAME = 'KevenGustavo';

// R07 — Strict Public Allowlist: ONLY curated public repositories are ever synced.
// Private repositories (e.g., sniper-job-agent, aureo, vaults) are NEVER queried or exposed.
const ALLOWLIST_REPOS = [
  'mds-mongodb-dbt-project',
  'postgres-ha-auto-failover-lab',
  'data-warehouse-project',
  'vigitel-dashboard',
  'movie-analytics-pipeline',
  'oceanix-data-plataform',
  'freelascope-ai',
  'Desafio_Lighthouse',
  'SGBP',
];

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'kevengustavo-portfolio-builder',
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  try {
    const [user, publicRepos] = await Promise.all([
      fetchJson(`https://api.github.com/users/${USERNAME}`),
      fetchJson(`https://api.github.com/users/${USERNAME}/repos?type=owner&per_page=100&sort=pushed`),
    ]);

    const repoMap = new Map(
      publicRepos
        .filter((r) => !r.private && !r.fork)
        .map((r) => [r.name, r]),
    );

    const repositories = {};
    for (const repoName of ALLOWLIST_REPOS) {
      const r = repoMap.get(repoName);
      if (!r) continue;
      repositories[repoName] = {
        name: r.name,
        url: r.html_url,
        homepage: r.homepage || '',
        description: r.description || '',
        language: r.language || '',
        topics: Array.isArray(r.topics) ? r.topics : [],
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        pushedAt: r.pushed_at,
        updatedAt: r.updated_at,
      };
    }

    const languageTotals = {};
    for (const r of publicRepos) {
      if (r.private || r.fork || !r.language) continue;
      languageTotals[r.language] = (languageTotals[r.language] || 0) + 1;
    }

    const topLanguages = Object.entries(languageTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));

    const snapshot = {
      syncedAt: new Date().toISOString(),
      source: 'github-rest-api',
      profile: {
        login: user.login,
        name: user.name || 'Keven Gomes',
        publicRepos: user.public_repos ?? publicRepos.length,
        followers: user.followers ?? 0,
        avatarUrl: user.avatar_url || '',
        htmlUrl: user.html_url || `https://github.com/${USERNAME}`,
      },
      topLanguages,
      repositories,
    };

    await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await fs.writeFile(OUTPUT_PATH, JSON.stringify(snapshot, null, 2) + '\n', 'utf-8');
    console.log(
      `[sync:github] Synced ${Object.keys(repositories).length} allowlisted public repos (${snapshot.profile.publicRepos} public total).`,
    );
  } catch (err) {
    console.warn(`[sync:github] Fallback to existing snapshot: ${err.message}`);
    try {
      await fs.access(OUTPUT_PATH);
    } catch {
      const fallback = {
        syncedAt: new Date().toISOString(),
        source: 'fallback',
        profile: {
          login: USERNAME,
          name: 'Keven Gomes',
          publicRepos: 24,
          followers: 4,
          avatarUrl: 'https://avatars.githubusercontent.com/u/62486305?v=4',
          htmlUrl: `https://github.com/${USERNAME}`,
        },
        topLanguages: [
          { name: 'Python', count: 10 },
          { name: 'Java', count: 4 },
          { name: 'TSQL', count: 1 },
          { name: 'Vue', count: 1 },
        ],
        repositories: {},
      };
      await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
      await fs.writeFile(OUTPUT_PATH, JSON.stringify(fallback, null, 2) + '\n', 'utf-8');
    }
  }
}

main();
