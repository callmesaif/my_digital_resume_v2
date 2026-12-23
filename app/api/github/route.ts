import { NextResponse } from "next/server";

export const revalidate = 3600;

type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
};

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/callmesaif/repos?type=owner&sort=updated&per_page=30",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json({ error: "GitHub API request failed" }, { status: 502 });
    }

    const repositories = (await response.json()) as GitHubRepository[];
    const visible = repositories
      .filter((repo) => !repo.fork)
      .slice(0, 6)
      .map(({ id, name, description, html_url, language, stargazers_count, updated_at }) => ({
        id,
        name,
        description,
        html_url,
        language,
        stargazers_count,
        updated_at,
      }));

    return NextResponse.json(visible, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch {
    return NextResponse.json({ error: "Unable to reach GitHub" }, { status: 502 });
  }
}
