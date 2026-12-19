// Fetches live stats for the hero from the GitHub API and writes src/data/stats.json.
// Same pattern as the README excerpt data: run this to refresh, commit the result.
//
//   node scripts/fetch-stats.mjs
//
const USER = 'comradesean';
const headers = {
  'User-Agent': 'portfolio-site-stats-script',
  Accept: 'application/vnd.github+json',
};

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

const user = await getJson(`https://api.github.com/users/${USER}`);
const repos = await getJson(`https://api.github.com/users/${USER}/repos?per_page=100`);

// "Active since" = the account's join date (GitHub created_at).
const newestPush = repos.map((r) => r.pushed_at).sort().at(-1);

const stats = {
  fetchedAt: new Date().toISOString().slice(0, 10),
  publicRepos: user.public_repos,
  totalStars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
  activeSince: user.created_at.slice(0, 4),
  lastPush: (newestPush ?? '').slice(0, 7),
};

const out = new URL('../src/data/stats.json', import.meta.url);
const { writeFileSync } = await import('node:fs');
writeFileSync(out, JSON.stringify(stats, null, 2) + '\n');
console.log(`wrote ${out.pathname}:\n`, stats);