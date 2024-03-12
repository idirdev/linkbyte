import { NextRequest, NextResponse } from "next/server";
import { getAllLinksWithStats, getAggregateStats } from "@/lib/store";
import type { StatsResponse, ApiError } from "@/lib/types";

/**
 * GET /api/stats
 *
 * Returns all links with their full analytics data, including:
 * - Per-link click counts and clicksByDate breakdowns
 * - Aggregate totals (totalLinks, totalClicks)
 *
 * Query parameters (optional):
 *   - sort: "newest" | "oldest" | "most-clicks" | "least-clicks" (default: "newest")
 *   - search: filter links whose original URL contains this string
 *   - limit: max number of links to return (default: all)
 *   - offset: pagination offset (default: 0)
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<StatsResponse | ApiError>> {
  try {
    const { searchParams } = new URL(request.url);
    const sort = searchParams.get("sort") || "newest";
    const search = searchParams.get("search")?.toLowerCase() || "";
    const limitParam = searchParams.get("limit");
    const offsetParam = searchParams.get("offset");

    // Get all links with stats
    let links = getAllLinksWithStats();

    // Apply search filter
    if (search) {
      links = links.filter(
        (link) =>
          link.originalUrl.toLowerCase().includes(search) ||
          link.code.toLowerCase().includes(search) ||
          link.shortUrl.toLowerCase().includes(search)
      );
    }

    // Apply sorting
    switch (sort) {
      case "oldest":
        links.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "most-clicks":
        links.sort((a, b) => b.clicks - a.clicks);
        break;
      case "least-clicks":
        links.sort((a, b) => a.clicks - b.clicks);
        break;
      case "newest":
      default:
        links.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    // Apply pagination
    const offset = offsetParam ? Math.max(0, parseInt(offsetParam, 10)) : 0;
    const limit = limitParam ? Math.max(1, parseInt(limitParam, 10)) : links.length;

    const paginatedLinks = links.slice(offset, offset + limit);

    // Get aggregate stats
    const aggregates = getAggregateStats();

    return NextResponse.json({
      success: true as const,
      links: paginatedLinks,
      totalLinks: aggregates.totalLinks,
      totalClicks: aggregates.totalClicks,
    });
  } catch (error) {
    console.error("[GET /api/stats] Error:", error);
    return NextResponse.json(
      {
        success: false as const,
        error: "Failed to fetch stats.",
      },
      { status: 500 }
    );
  }
}
