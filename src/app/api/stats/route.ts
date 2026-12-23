export const dynamic = "force-dynamic";

type Repo = { fork: boolean; name: string; language: string | null; html_url: string };
type GithubProfile = { public_repos: number; followers: number };
type Count = { difficulty: string; count: number };

async function getJson<T>(url: string, init: RequestInit): Promise<T | null> {
  try {
    const response = await fetch(url, { ...init, signal: AbortSignal.timeout(6500) });
    return response.ok ? await response.json() as T : null;
  } catch { return null; }
}

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Dinesh-Portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const [profile, repos, lc] = await Promise.all([
    getJson<GithubProfile>("https://api.github.com/users/Dinesh2k06", { headers }),
    getJson<Repo[]>("https://api.github.com/users/Dinesh2k06/repos?sort=updated&per_page=15", { headers }),
    getJson<{ data?: { matchedUser?: { submitStatsGlobal?: { acSubmissionNum?: Count[] } } } }>("https://leetcode.com/graphql", {
      method: "POST", headers: { "Content-Type": "application/json", Referer: "https://leetcode.com", "User-Agent": "Dinesh-Portfolio" },
      body: JSON.stringify({ query: "query profile($username:String!){matchedUser(username:$username){submitStatsGlobal{acSubmissionNum{difficulty count}}}}", variables: { username: "Dinesh__2006" } })
    })
  ]);
  const counts = lc?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
  const count = (difficulty: string) => counts?.find(item => item.difficulty === difficulty)?.count;
  const all = count("All"), easy = count("Easy"), medium = count("Medium"), hard = count("Hard");
  return Response.json({
    githubProfile: profile && Number.isFinite(profile.public_repos) && Number.isFinite(profile.followers) ? { publicRepos: profile.public_repos, followers: profile.followers } : null,
    githubRepos: Array.isArray(repos) ? repos.filter(r => !r.fork && typeof r.html_url === "string" && r.html_url.startsWith("https://github.com/")).slice(0, 4).map(r => ({ name: r.name, language: r.language ?? "Code", htmlUrl: r.html_url })) : [],
    leetcode: all !== undefined && easy !== undefined && medium !== undefined && hard !== undefined ? { totalSolved: all, easySolved: easy, mediumSolved: medium, hardSolved: hard } : null,
  }, { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60" } });
}
