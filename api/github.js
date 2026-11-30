module.exports = async (req, res) => {
    try {
        const user = 'Prosunsajal4';
        const headers = {
            'User-Agent': 'prosun-portfolio',
            'Accept': 'application/vnd.github+json'
        };

        const [userRes, repoRes] = await Promise.all([
            fetch(`https://api.github.com/users/${user}`, { headers }),
            fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, { headers })
        ]);

        const userData = userRes.ok ? await userRes.json() : null;
        const repos = repoRes.ok ? await repoRes.json() : [];
        const stars = Array.isArray(repos)
            ? repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
            : null;

        res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
        res.status(200).json({
            repos: userData ? userData.public_repos : null,
            followers: userData ? userData.followers : null,
            stars,
            updated: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'github_unavailable' });
    }
};
