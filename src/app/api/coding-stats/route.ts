import { NextResponse } from "next/server";
import { config } from "@/data/config";

const STATS_REVALIDATE_SECONDS = 300;

export const revalidate = 300;

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type CodingStatsPayload = {
  github: {
    username: string;
    total: number;
    publicRepos: number;
    contributions: ContributionDay[];
  } | null;
  leetcode: {
    username: string;
    totalSolved: number;
    easy: number;
    medium: number;
    hard: number;
    streak: number;
    totalActiveDays: number;
    ranking: number | null;
  } | null;
};

async function fetchGitHubStats(): Promise<CodingStatsPayload["github"]> {
  const username = config.githubUsername;
  const [contribRes, userRes] = await Promise.allSettled([
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      next: { revalidate: STATS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    }),
    fetch(`https://api.github.com/users/${username}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: STATS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    }),
  ]);

  if (contribRes.status !== "fulfilled" || !contribRes.value.ok) {
    return null;
  }

  const contribData = await contribRes.value.json();
  const userData =
    userRes.status === "fulfilled" && userRes.value.ok
      ? await userRes.value.json()
      : null;

  const contributions: ContributionDay[] = Array.isArray(contribData?.contributions)
    ? contribData.contributions
    : [];

  return {
    username,
    total: Number(contribData?.total?.lastYear ?? 0),
    publicRepos: Number(userData?.public_repos ?? 0),
    contributions,
  };
}

async function fetchLeetCodeStats(): Promise<CodingStatsPayload["leetcode"]> {
  const username = "Nirattay";
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            profile {
              ranking
            }
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
            userCalendar {
              streak
              totalActiveDays
            }
          }
        }
      `,
      variables: { username },
    }),
    next: { revalidate: STATS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const user = json?.data?.matchedUser;
  if (!user) return null;

  const nums: { difficulty: string; count: number }[] =
    user?.submitStats?.acSubmissionNum ?? [];
  const getCount = (diff: string) =>
    nums.find((item) => item.difficulty === diff)?.count ?? 0;

  return {
    username,
    totalSolved: getCount("All"),
    easy: getCount("Easy"),
    medium: getCount("Medium"),
    hard: getCount("Hard"),
    streak: Number(user?.userCalendar?.streak ?? 0),
    totalActiveDays: Number(user?.userCalendar?.totalActiveDays ?? 0),
    ranking: user?.profile?.ranking ?? null,
  };
}

export async function GET() {
  const [gh, lc] = await Promise.allSettled([
    fetchGitHubStats(),
    fetchLeetCodeStats(),
  ]);

  const payload: CodingStatsPayload = {
    github: gh.status === "fulfilled" ? gh.value : null,
    leetcode: lc.status === "fulfilled" ? lc.value : null,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
