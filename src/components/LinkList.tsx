"use client";

import { useState, useMemo } from "react";
import LinkCard from "./LinkCard";
import type { LinkStats, LinkFilter } from "@/lib/types";

interface LinkListProps {
  links: LinkStats[];
  loading?: boolean;
}

export default function LinkList({ links, loading = false }: LinkListProps) {
  const [filter, setFilter] = useState<LinkFilter>({
    search: "",
    sortBy: "newest",
  });

  const filteredLinks = useMemo(() => {
    let result = [...links];

    // Apply search filter
    if (filter.search.trim()) {
      const query = filter.search.toLowerCase().trim();
      result = result.filter(
        (link) =>
          link.originalUrl.toLowerCase().includes(query) ||
          link.code.toLowerCase().includes(query) ||
          link.shortUrl.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    switch (filter.sortBy) {
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "most-clicks":
        result.sort((a, b) => b.clicks - a.clicks);
        break;
      case "least-clicks":
        result.sort((a, b) => a.clicks - b.clicks);
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [links, filter]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <div className="h-5 w-48 rounded bg-surface-300" />
                <div className="h-4 w-72 rounded bg-surface-300" />
                <div className="h-3 w-32 rounded bg-surface-300" />
              </div>
              <div className="h-10 w-24 rounded-lg bg-surface-300" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative flex-1 sm:max-w-sm">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            type="text"
            value={filter.search}
            onChange={(e) =>
              setFilter((prev) => ({ ...prev, search: e.target.value }))
            }
            placeholder="Search links..."
            className="input-field pl-10 text-sm"
          />
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-slate-500">Sort by:</label>
          <select
            value={filter.sortBy}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                sortBy: e.target.value as LinkFilter["sortBy"],
              }))
            }
            className="rounded-lg border border-surface-400 bg-surface-50 px-3 py-2 text-sm text-slate-300 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="most-clicks">Most clicks</option>
            <option value="least-clicks">Least clicks</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-500">
        {filteredLinks.length === links.length
          ? `${links.length} link${links.length !== 1 ? "s" : ""}`
          : `${filteredLinks.length} of ${links.length} links`}
      </p>

      {/* Links */}
      {filteredLinks.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-12 text-center">
          <svg
            className="mb-4 h-12 w-12 text-surface-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-6.364-6.364L4.5 8.25a4.5 4.5 0 001.242 7.244"
            />
          </svg>
          {filter.search ? (
            <>
              <p className="text-slate-400">No links match your search.</p>
              <button
                onClick={() => setFilter((prev) => ({ ...prev, search: "" }))}
                className="mt-2 text-sm text-brand-400 hover:text-brand-300"
              >
                Clear search
              </button>
            </>
          ) : (
            <p className="text-slate-400">
              No links yet. Shorten your first URL above!
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLinks.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </div>
      )}
    </div>
  );
}
