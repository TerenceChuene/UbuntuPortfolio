import { portfolio } from "@/lib/portfolio";

export const GITHUB_USERNAME =
  portfolio.github.replace(/^https?:\/\/github\.com\//, "").replace(/\/$/, "") ||
  "TerenceChuene";

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  pushedAt: string;
  updatedAt: string;
  createdAt: string;
  fork: boolean;
  archived: boolean;
}

/** Optional curated extras matched onto GitHub repos by name. */
export interface FeaturedProjectMeta {
  name: string;
  subtitle?: string;
  tech?: readonly string[];
  year?: string;
  context?: string;
  bullets?: readonly string[];
}

type GithubApiRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
};

export function mapGithubRepo(repo: GithubApiRepo): GithubRepo {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    htmlUrl: repo.html_url,
    homepage: repo.homepage || null,
    language: repo.language,
    topics: repo.topics ?? [],
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
    pushedAt: repo.pushed_at,
    updatedAt: repo.updated_at,
    createdAt: repo.created_at,
    fork: repo.fork,
    archived: repo.archived,
  };
}

export function shouldIncludeRepo(repo: GithubRepo, username: string): boolean {
  if (repo.fork || repo.archived) return false;
  // Profile README / config repo
  if (repo.name.toLowerCase() === username.toLowerCase()) return false;
  return true;
}

export async function fetchGithubRepos(options?: {
  username?: string;
  token?: string;
  perPage?: number;
}): Promise<GithubRepo[]> {
  const username = options?.username ?? GITHUB_USERNAME;
  const perPage = options?.perPage ?? 100;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "ubuntu-portfolio",
  };

  const token = options?.token ?? process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = `https://api.github.com/users/${encodeURIComponent(
    username
  )}/repos?sort=updated&direction=desc&per_page=${perPage}&type=owner`;

  const res = await fetch(url, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `GitHub API error ${res.status}: ${body.slice(0, 200) || res.statusText}`
    );
  }

  const data = (await res.json()) as GithubApiRepo[];
  return data
    .map(mapGithubRepo)
    .filter((repo) => shouldIncludeRepo(repo, username));
}

export function findFeaturedMeta(
  repoName: string,
  featured: readonly FeaturedProjectMeta[] = portfolio.projects
): FeaturedProjectMeta | undefined {
  const needle = repoName.toLowerCase().replace(/[-_\s]/g, "");
  return featured.find((p) => {
    const hay = p.name.toLowerCase().replace(/[-_\s]/g, "");
    return hay === needle || needle.includes(hay) || hay.includes(needle);
  });
}

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C#": "#178600",
  Java: "#b07219",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  Shell: "#89e051",
};
