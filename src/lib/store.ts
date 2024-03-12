import type { Link, LinkStats } from "./types";

/**
 * In-memory store for links.
 *
 * In production you would replace this with a database (Postgres, Redis, etc.).
 * This module uses a singleton Map so the data persists across API route
 * invocations within the same server process.
 */

interface StoredLink extends Link {
  /** Click timestamps for per-date analytics */
  clickTimestamps: string[];
}

// Singleton maps — survive across requests in the same process
const linksById: Map<string, StoredLink> = new Map();
const linksByCode: Map<string, StoredLink> = new Map();

/**
 * Seed a few demo links so the dashboard is not empty on first visit.
 */
function seedDemoData(): void {
  if (linksById.size > 0) return;

  const now = new Date();
  const demoLinks: Array<{
    code: string;
    url: string;
    clicks: number;
    daysAgo: number;
  }> = [
    {
      code: "nextjs",
      url: "https://nextjs.org/docs/getting-started",
      clicks: 142,
      daysAgo: 7,
    },
    {
      code: "tailwind",
      url: "https://tailwindcss.com/docs/installation",
      clicks: 89,
      daysAgo: 5,
    },
    {
      code: "github",
      url: "https://github.com/idirdev/linkbyte",
      clicks: 67,
      daysAgo: 3,
    },
    {
      code: "ts-docs",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      clicks: 45,
      daysAgo: 2,
    },
    {
      code: "vercel",
      url: "https://vercel.com/docs/deployments/overview",
      clicks: 23,
      daysAgo: 1,
    },
  ];

  for (const demo of demoLinks) {
    const createdAt = new Date(
      now.getTime() - demo.daysAgo * 24 * 60 * 60 * 1000
    );

    // Generate fake click timestamps spread across days
    const clickTimestamps: string[] = [];
    for (let i = 0; i < demo.clicks; i++) {
      const clickTime = new Date(
        createdAt.getTime() +
          Math.random() * (now.getTime() - createdAt.getTime())
      );
      clickTimestamps.push(clickTime.toISOString());
    }

    const link: StoredLink = {
      id: demo.code,
      code: demo.code,
      originalUrl: demo.url,
      shortUrl: `http://localhost:3000/${demo.code}`,
      clicks: demo.clicks,
      createdAt: createdAt.toISOString(),
      lastClickedAt:
        clickTimestamps.length > 0
          ? clickTimestamps[clickTimestamps.length - 1]
          : null,
      clickTimestamps,
    };

    linksById.set(link.id, link);
    linksByCode.set(link.code, link);
  }
}

// Run seed on module load
seedDemoData();

/**
 * Create a new shortened link.
 */
export function createLink(
  code: string,
  originalUrl: string,
  baseUrl: string
): Link {
  if (linksByCode.has(code)) {
    throw new Error(`Code "${code}" is already in use.`);
  }

  const now = new Date().toISOString();
  const stored: StoredLink = {
    id: code,
    code,
    originalUrl,
    shortUrl: `${baseUrl}/${code}`,
    clicks: 0,
    createdAt: now,
    lastClickedAt: null,
    clickTimestamps: [],
  };

  linksById.set(code, stored);
  linksByCode.set(code, stored);

  // Return a clean Link (no internal fields)
  return toLink(stored);
}

/**
 * Look up a link by its short code.
 */
export function getLinkByCode(code: string): Link | null {
  const stored = linksByCode.get(code);
  return stored ? toLink(stored) : null;
}

/**
 * Record a click on a link. Returns the original URL for redirect,
 * or null if the code does not exist.
 */
export function recordClick(code: string): string | null {
  const stored = linksByCode.get(code);
  if (!stored) return null;

  const now = new Date().toISOString();
  stored.clicks += 1;
  stored.lastClickedAt = now;
  stored.clickTimestamps.push(now);

  return stored.originalUrl;
}

/**
 * Check whether a short code is already taken.
 */
export function codeExists(code: string): boolean {
  return linksByCode.has(code);
}

/**
 * Return all links as LinkStats (with clicksByDate breakdowns).
 */
export function getAllLinksWithStats(): LinkStats[] {
  const results: LinkStats[] = [];

  for (const stored of linksById.values()) {
    const clicksByDate: Record<string, number> = {};

    for (const ts of stored.clickTimestamps) {
      const dateKey = ts.slice(0, 10); // "YYYY-MM-DD"
      clicksByDate[dateKey] = (clicksByDate[dateKey] || 0) + 1;
    }

    results.push({
      ...toLink(stored),
      clicksByDate,
    });
  }

  // Sort newest first
  results.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return results;
}

/**
 * Get aggregate stats.
 */
export function getAggregateStats(): { totalLinks: number; totalClicks: number } {
  let totalClicks = 0;
  for (const stored of linksById.values()) {
    totalClicks += stored.clicks;
  }
  return { totalLinks: linksById.size, totalClicks };
}

/**
 * Delete a link by code.
 */
export function deleteLink(code: string): boolean {
  const stored = linksByCode.get(code);
  if (!stored) return false;

  linksById.delete(stored.id);
  linksByCode.delete(code);
  return true;
}

/**
 * Strip internal fields from StoredLink to produce a clean Link.
 */
function toLink(stored: StoredLink): Link {
  return {
    id: stored.id,
    code: stored.code,
    originalUrl: stored.originalUrl,
    shortUrl: stored.shortUrl,
    clicks: stored.clicks,
    createdAt: stored.createdAt,
    lastClickedAt: stored.lastClickedAt,
  };
}
