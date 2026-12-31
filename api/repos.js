import process from 'node:process';
import portfolioData from '../src/data/portfolioData.js';

const displayedRepoNames = [
  'my-pixel-pet',
  'kirollosr-portfolio',
  'websiter-crawler',
  'bookmark-api',
  'user-activity-tracker',
];

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method not allowed' });
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) return res.status(500).json({ error: 'GitHub token is not configured' });

  const username = portfolioData.personal.githubUsername;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'kirollos-portfolio',
  };
  const reposResponse = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
    { headers }
  );
  if (!reposResponse.ok) {
    return res.status(reposResponse.status).json({ error: 'github error' });
  }

  const repos = await reposResponse.json();
  if (!Array.isArray(repos)) {
    return res.status(502).json({ error: 'invalid GitHub response' });
  }
  const displayedRepos = repos
    .filter((repo) => displayedRepoNames.includes(repo.name))
    .sort(
      (a, b) =>
        displayedRepoNames.indexOf(a.name) - displayedRepoNames.indexOf(b.name)
    );

  const commitResults = await Promise.all(
    displayedRepos.map(async (repo) => {
      const commitsResponse = await fetch(
        `https://api.github.com/repos/${repo.full_name}/commits?author=${username}&per_page=1`,
        { headers }
      );
      if (!commitsResponse.ok) {
        return { status: commitsResponse.status };
      }

      const linkHeader = commitsResponse.headers.get('link');
      let commitCount = 0;
      if (linkHeader) {
        const lastMatch = linkHeader.match(/&page=(\d+)>; rel="last"/);
        commitCount = lastMatch ? Number.parseInt(lastMatch[1], 10) : 0;
      } else {
        const commits = await commitsResponse.json();
        if (!Array.isArray(commits)) return { status: 502 };
        commitCount = commits.length > 0 ? 1 : 0;
      }

      return { repo: { ...repo, commitCount } };
    })
  );

  const failedCommitResult = commitResults.find((result) => 'status' in result);
  if (failedCommitResult) {
    return res.status(failedCommitResult.status).json({ error: 'github error' });
  }

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  return res.json(commitResults.map((result) => result.repo));
}
