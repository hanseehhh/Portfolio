export const GITHUB_USERNAME = "hanseehhh";

export interface ContributionDay {
  date: string;
  count: number;
}

export interface ContributionCalendar {
  total: number;
  /** Each inner array is one week (column), oldest first. */
  weeks: ContributionDay[][];
}

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: { date: string; contributionCount: number }[];
          }[];
        };
      };
    } | null;
  };
  errors?: { message: string }[];
}

/**
 * Reads the contribution calendar from GitHub's GraphQL API.
 *
 * Private contributions are only counted once "Private contributions" is turned
 * on in the profile's Contribution settings — the API respects that same switch,
 * so a token alone is not enough.
 *
 * Returns null when the token is missing or the request fails, so the page can
 * simply leave the section out instead of breaking the build.
 */
export async function getContributions(): Promise<ContributionCalendar | null> {
  const token = process.env.GITHUB_PAT;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { login: GITHUB_USERNAME },
      }),
      // Refetch at most once an hour.
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as GraphQLResponse;
    const calendar = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!calendar) return null;

    return {
      total: calendar.totalContributions,
      weeks: calendar.weeks.map((week) =>
        week.contributionDays.map(({ date, contributionCount }) => ({
          date,
          count: contributionCount,
        })),
      ),
    };
  } catch {
    return null;
  }
}

/** Buckets a day's count into one of five shades, the way GitHub does. */
export function levelFor(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (max <= 0) return 1;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}
