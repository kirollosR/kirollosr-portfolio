import process from 'node:process';
import portfolioData from '../src/data/portfolioData.js';

export default async function handler(req, res) {
  const { from, to } = req.query;
  const username = portfolioData.personal.githubUsername;
  if (!from || !to) return res.status(400).json({ error: 'from and to are required' });
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.GITHUB_TOKEN,
      'Content-Type': 'application/json',
      'User-Agent': 'kirollos-portfolio',
    },
    body: JSON.stringify({
      query: 'query($username:String!,$from:DateTime!,$to:DateTime!){ user(login:$username){ contributionsCollection(from:$from,to:$to){ totalCommitContributions totalPullRequestContributions totalIssueContributions totalRepositoriesWithContributedCommits contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } publicRepos: repositories(privacy: PUBLIC){ totalCount } } }',
      variables: { username, from, to },
    }),
  });
  if (!r.ok) return res.status(r.status).json({ error: 'github error' });
  const data = await r.json();
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  return res.json(data);
}
