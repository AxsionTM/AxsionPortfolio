import type {
  ContributionDay,
  ContributionMonth,
  GitHubActivityData,
  GitHubProfile,
} from "@/types";

const GITHUB_USER = "AxsionTM";
const API_URL = "https://api.github.com";
const REVALIDATE_SECONDS = 60 * 60; // 1 hour

const MONTH_LABELS = [
  "Янв",
  "Фев",
  "Мар",
  "Апр",
  "Май",
  "Июн",
  "Июл",
  "Авг",
  "Сен",
  "Окт",
  "Ноя",
  "Дек",
];

function authHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "AxsionPortfolio",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/** Профиль пользователя через публичный REST API (работает и без токена). */
async function fetchProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(`${API_URL}/users/${GITHUB_USER}`, {
      headers: authHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      login: data.login,
      name: data.name ?? null,
      avatarUrl: data.avatar_url,
      bio: data.bio ?? null,
      followers: data.followers ?? 0,
      following: data.following ?? 0,
      publicRepos: data.public_repos ?? 0,
      htmlUrl: data.html_url,
    };
  } catch {
    return null;
  }
}

function countToLevel(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (max <= 1) return 4;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

/** Строит подписи месяцев по неделям на основе диапазона дат. */
function buildMonths(
  days: ContributionDay[],
  firstWeekday: number
): ContributionMonth[] {
  if (days.length === 0) return [];
  const months: ContributionMonth[] = [];
  let lastMonth = -1;
  days.forEach((day, index) => {
    const date = new Date(`${day.date}T00:00:00Z`);
    const month = date.getUTCMonth();
    if (month !== lastMonth) {
      lastMonth = month;
      const label = MONTH_LABELS[month];
      const week = Math.floor((index + firstWeekday) / 7);
      const previous = months[months.length - 1];
      // Каждый месяц подписываем один раз и не ближе двух недель к предыдущей подписи.
      const duplicate = months.some((m) => m.label === label);
      if (!duplicate && (!previous || week - previous.index >= 2)) {
        months.push({ label, index: week });
      }
    }
  });
  return months;
}

function finalize(
  days: ContributionDay[],
  total: number,
  source: GitHubActivityData["source"]
): Pick<GitHubActivityData, "contributions" | "totalContributions" | "months" | "source"> {
  const firstWeekday = days.length
    ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
    : 0;
  return {
    contributions: days,
    totalContributions: total,
    months: buildMonths(days, firstWeekday),
    source,
  };
}

/** Настоящий календарь вкладов через GitHub GraphQL (нужен токен). */
async function fetchContributionsGraphQL(): Promise<
  Pick<GitHubActivityData, "contributions" | "totalContributions" | "months" | "source"> | null
> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const to = new Date();
  const from = new Date(to);
  from.setUTCFullYear(from.getUTCFullYear() - 1);

  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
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

  try {
    const res = await fetch(`${API_URL}/graphql`, {
      method: "POST",
      headers: {
        ...authHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { login: GITHUB_USER, from: from.toISOString(), to: to.toISOString() },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) return null;

    const flat: Array<{ date: string; count: number }> = calendar.weeks.flatMap(
      (week: { contributionDays: Array<{ date: string; contributionCount: number }> }) =>
        week.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
    );
    const max = Math.max(1, ...flat.map((d) => d.count));
    const days: ContributionDay[] = flat.map((d) => ({
      date: d.date,
      count: d.count,
      level: countToLevel(d.count, max),
    }));
    return finalize(days, calendar.totalContributions ?? 0, "graphql");
  } catch {
    return null;
  }
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

/**
 * Резервный источник: публичная страница вкладов GitHub.
 * Никаких токенов не нужно, данные настоящие.
 */
async function fetchContributionsPublicPage(): Promise<
  Pick<GitHubActivityData, "contributions" | "totalContributions" | "months" | "source"> | null
> {
  try {
    const res = await fetch(
      `https://github.com/users/${GITHUB_USER}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "User-Agent": "Mozilla/5.0 (compatible; AxsionPortfolio)",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    );
    if (!res.ok) return null;
    const html = await res.text();

    const cells = [
      ...html.matchAll(
        /data-date="(\d{4}-\d{2}-\d{2})"[^>]*?data-level="([0-4])"/g
      ),
    ];
    if (cells.length === 0) return null;

    const tooltips = [
      ...html.matchAll(/<tool-tip[^>]*>([\s\S]*?)<\/tool-tip>/g),
    ].map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, " ").trim()));

    const days: ContributionDay[] = cells.map((cell, i) => {
      const tip = tooltips[i] ?? "";
      const countMatch = tip.match(/^(\d+)\s+contribution/i);
      const count = countMatch ? Number(countMatch[1]) : 0;
      return {
        date: cell[1],
        count,
        level: Number(cell[2]) as 0 | 1 | 2 | 3 | 4,
      };
    });

    const totalMatch = html.match(/([\d,]+)\s+contribution[s]?\s+in the last year/i);
    const total = totalMatch
      ? Number(totalMatch[1].replace(/,/g, ""))
      : days.reduce((sum, d) => sum + d.count, 0);

    return finalize(days, total, "public-page");
  } catch {
    return null;
  }
}

/** Собирает реальные данные профиля и активности с корректным fallback. */
export async function getGitHubActivity(): Promise<GitHubActivityData> {
  const profile = await fetchProfile();

  const contributions =
    (await fetchContributionsGraphQL()) ??
    (await fetchContributionsPublicPage());

  if (!contributions) {
    return {
      profile,
      contributions: [],
      totalContributions: 0,
      months: [],
      source: "unavailable",
    };
  }

  return { profile, ...contributions };
}
