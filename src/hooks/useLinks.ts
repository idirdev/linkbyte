"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Link, LinkStats, StatsResponse, ShortenResponse } from "@/lib/types";

interface UseLinksReturn {
  /** All links with stats */
  links: LinkStats[];
  /** Total number of links */
  totalLinks: number;
  /** Total number of clicks across all links */
  totalClicks: number;
  /** Whether data is being loaded */
  loading: boolean;
  /** Error message, if any */
  error: string | null;
  /** Create a new shortened link */
  createLink: (url: string, customCode?: string) => Promise<Link | null>;
  /** Refresh links data from the server */
  refresh: () => Promise<void>;
  /** Whether a link is currently being created */
  creating: boolean;
}

/**
 * Custom hook for managing links — fetching stats and creating new links.
 *
 * Provides a simple interface for components to interact with the LinkByte
 * API without worrying about fetch logic, loading states, or error handling.
 */
export function useLinks(): UseLinksReturn {
  const [links, setLinks] = useState<LinkStats[]>([]);
  const [totalLinks, setTotalLinks] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Prevent double-fetch in StrictMode
  const hasFetched = useRef(false);

  /**
   * Fetch all links with stats from the API.
   */
  const refresh = useCallback(async () => {
    try {
      setError(null);

      const res = await fetch("/api/stats", {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Failed to fetch stats (HTTP ${res.status})`);
      }

      const data: StatsResponse = await res.json();

      if (!data.success) {
        throw new Error("API returned unsuccessful response.");
      }

      setLinks(data.links);
      setTotalLinks(data.totalLinks);
      setTotalClicks(data.totalClicks);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load links.";
      setError(message);
      console.error("[useLinks] refresh error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new shortened link via the API.
   * Returns the created Link on success, or null on failure.
   */
  const createLink = useCallback(
    async (url: string, customCode?: string): Promise<Link | null> => {
      try {
        setCreating(true);
        setError(null);

        const payload: { url: string; customCode?: string } = { url };
        if (customCode) {
          payload.customCode = customCode;
        }

        const res = await fetch("/api/shorten", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data: ShortenResponse | { success: false; error: string; details?: string } =
          await res.json();

        if (!res.ok || !data.success) {
          const errorData = data as { error: string; details?: string };
          throw new Error(errorData.details || errorData.error);
        }

        // Refresh the full list to get updated stats
        await refresh();

        return (data as ShortenResponse).link;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to create link.";
        setError(message);
        console.error("[useLinks] createLink error:", err);
        return null;
      } finally {
        setCreating(false);
      }
    },
    [refresh]
  );

  // Initial fetch on mount
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      refresh();
    }
  }, [refresh]);

  return {
    links,
    totalLinks,
    totalClicks,
    loading,
    error,
    createLink,
    refresh,
    creating,
  };
}
