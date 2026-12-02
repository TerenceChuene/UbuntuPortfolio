"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  FolderKanban,
  GitFork,
  Github,
  RefreshCw,
  Sparkles,
  Star,
} from "lucide-react";
import { portfolio } from "@/lib/portfolio";
import {
  findFeaturedMeta,
  GITHUB_USERNAME,
  LANGUAGE_COLORS,
  type GithubRepo,
} from "@/lib/github";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; repos: GithubRepo[]; fromCache?: boolean };

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 7);
  }
}

function ProjectCard({ repo, index }: { repo: GithubRepo; index: number }) {
  const featured = findFeaturedMeta(repo.name);
  const tech =
    featured?.tech?.length
      ? [...featured.tech]
      : [
          ...(repo.language ? [repo.language] : []),
          ...repo.topics.slice(0, 4),
        ].filter((value, i, arr) => arr.indexOf(value) === i);

  const description =
    featured?.subtitle ||
    repo.description ||
    "Open-source project on GitHub.";

  const year =
    featured?.year ||
    new Date(repo.pushedAt || repo.updatedAt).getFullYear().toString();

  return (
    <article className="rounded-2xl bg-white border border-black/5 overflow-hidden shadow-sm">
      <div
        className={`h-2 ${
          index % 2 === 0 ? "bg-ubuntu-orange" : "bg-ubuntu-aubergine"
        }`}
      />
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <span className="truncate">{featured?.name || repo.name}</span>
              {featured?.context === "Hackathon" && (
                <Sparkles size={16} className="text-amber-500 shrink-0" />
              )}
            </h2>
            <p className="text-sm text-gray-600 mt-0.5">{description}</p>
          </div>
          <div className="text-xs text-gray-500 text-right shrink-0">
            <div>{year}</div>
            {featured?.context && <div>{featured.context}</div>}
            {!featured?.context && (
              <div>Updated {formatDate(repo.pushedAt || repo.updatedAt)}</div>
            )}
          </div>
        </div>

        {tech.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
              >
                {repo.language === t && LANGUAGE_COLORS[t] && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: LANGUAGE_COLORS[t] }}
                  />
                )}
                {t}
              </span>
            ))}
          </div>
        )}

        {featured?.bullets && featured.bullets.length > 0 ? (
          <ul className="space-y-2 mb-4">
            {featured.bullets.map((b) => (
              <li
                key={b}
                className="text-sm text-gray-700 leading-relaxed pl-3 border-l-2 border-ubuntu-orange/40"
              >
                {b}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex items-center gap-3 text-xs text-gray-500 mr-auto">
            {repo.language && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor:
                      LANGUAGE_COLORS[repo.language] || "#8b949e",
                  }}
                />
                {repo.language}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Star size={12} />
              {repo.stargazersCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <GitFork size={12} />
              {repo.forksCount}
            </span>
          </div>

          <a
            href={repo.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-ubuntu-orange transition-colors"
          >
            <Github size={14} />
            Code
          </a>
          {repo.homepage && (
            <a
              href={
                repo.homepage.startsWith("http")
                  ? repo.homepage
                  : `https://${repo.homepage}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-ubuntu-orange transition-colors"
            >
              <ExternalLink size={14} />
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function StaticFallback() {
  return (
    <div className="grid gap-5">
      {portfolio.projects.map((project, index) => (
        <article
          key={project.name}
          className="rounded-2xl bg-white border border-black/5 overflow-hidden shadow-sm"
        >
          <div
            className={`h-2 ${
              index % 2 === 0 ? "bg-ubuntu-orange" : "bg-ubuntu-aubergine"
            }`}
          />
          <div className="p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  {project.name}
                  {project.context === "Hackathon" && (
                    <Sparkles size={16} className="text-amber-500" />
                  )}
                </h2>
                <p className="text-sm text-gray-600">{project.subtitle}</p>
              </div>
              <div className="text-xs text-gray-500 text-right">
                <div>{project.year}</div>
                {project.context && <div>{project.context}</div>}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {t}
                </span>
              ))}
            </div>
            <ul className="space-y-2">
              {project.bullets.map((b) => (
                <li
                  key={b}
                  className="text-sm text-gray-700 leading-relaxed pl-3 border-l-2 border-ubuntu-orange/40"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Projects() {
  const [state, setState] = useState<LoadState>({ status: "loading" });

  const load = async (signal?: AbortSignal) => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/github/repos", {
        signal,
        headers: { Accept: "application/json" },
      });
      const data = (await res.json()) as {
        repos?: GithubRepo[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      setState({ status: "ready", repos: data.repos ?? [] });
    } catch (error) {
      if (signal?.aborted) return;
      setState({
        status: "error",
        message:
          error instanceof Error ? error.message : "Could not load projects",
      });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, []);

  return (
    <div className="h-full overflow-auto bg-[#f7f6f4] p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-violet-600 flex items-center justify-center">
            <FolderKanban className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Projects</h1>
            <p className="text-sm text-gray-600">
              Live from{" "}
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ubuntu-orange hover:underline"
              >
                github.com/{GITHUB_USERNAME}
              </a>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={state.status === "loading"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-black/10 text-gray-700 hover:border-ubuntu-orange/40 disabled:opacity-60 transition-colors"
        >
          <RefreshCw
            size={13}
            className={state.status === "loading" ? "animate-spin" : undefined}
          />
          Refresh
        </button>
      </div>

      {state.status === "loading" && (
        <div className="grid gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-black/5 overflow-hidden"
            >
              <div className="h-2 bg-gray-200 animate-pulse" />
              <div className="p-5 md:p-6 space-y-3">
                <div className="h-5 w-1/3 rounded bg-gray-200 animate-pulse" />
                <div className="h-4 w-2/3 rounded bg-gray-100 animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-6 w-16 rounded bg-gray-100 animate-pulse" />
                  <div className="h-6 w-20 rounded bg-gray-100 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {state.status === "error" && (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Couldn’t reach GitHub ({state.message}). Showing curated projects
          instead.
        </div>
      )}

      {state.status === "ready" && state.repos.length === 0 && (
        <div className="mb-5 rounded-xl border border-black/5 bg-white px-4 py-3 text-sm text-gray-600">
          No public repositories found for @{GITHUB_USERNAME}.
        </div>
      )}

      {state.status === "ready" && (
        <div className="grid gap-5">
          {portfolio.projects
            .filter(
              (project) =>
                !state.repos.some((repo) => findFeaturedMeta(repo.name, [project]))
            )
            .map((project, index) => (
              <article
                key={`featured-${project.name}`}
                className="rounded-2xl bg-white border border-black/5 overflow-hidden shadow-sm"
              >
                <div
                  className={`h-2 ${
                    index % 2 === 0 ? "bg-ubuntu-orange" : "bg-ubuntu-aubergine"
                  }`}
                />
                <div className="p-5 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        {project.name}
                        {project.context === "Hackathon" && (
                          <Sparkles size={16} className="text-amber-500" />
                        )}
                      </h2>
                      <p className="text-sm text-gray-600">{project.subtitle}</p>
                    </div>
                    <div className="text-xs text-gray-500 text-right">
                      <div>{project.year}</div>
                      {project.context && <div>{project.context}</div>}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm text-gray-700 leading-relaxed pl-3 border-l-2 border-ubuntu-orange/40"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

          {state.repos.map((repo, index) => (
            <ProjectCard key={repo.id} repo={repo} index={index} />
          ))}
        </div>
      )}

      {state.status === "error" && <StaticFallback />}
    </div>
  );
}
