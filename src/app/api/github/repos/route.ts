import { NextResponse } from "next/server";
import { fetchGithubRepos, GITHUB_USERNAME } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  try {
    const repos = await fetchGithubRepos({
      username: GITHUB_USERNAME,
      token: process.env.GITHUB_TOKEN,
    });

    return NextResponse.json(
      {
        username: GITHUB_USERNAME,
        fetchedAt: new Date().toISOString(),
        repos,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch GitHub repos";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
