"use client";

import CopyButton from "./CopyButton";
import { formatUrl, timeAgo, formatNumber, extractDomain } from "@/lib/utils";
import type { LinkStats } from "@/lib/types";

interface LinkCardProps {
  link: LinkStats;
}

export default function LinkCard({ link }: LinkCardProps) {
  const domain = extractDomain(link.originalUrl);
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;

  return (
    <div className="card-hover group animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Left side: link info */}
        <div className="min-w-0 flex-1 space-y-2">
          {/* Short URL */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
              <svg
                className="h-4 w-4 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-6.364-6.364L4.5 8.25a4.5 4.5 0 001.242 7.244"
                />
              </svg>
            </div>
            <span className="font-mono text-sm font-semibold text-brand-400">
              {link.shortUrl.replace(/^https?:\/\//, "")}
            </span>
            <CopyButton text={link.shortUrl} size="sm" />
          </div>

          {/* Original URL */}
          <div className="flex items-center gap-2 pl-10">
            <img
              src={faviconUrl}
              alt=""
              className="h-4 w-4 rounded"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-sm text-slate-400 transition-colors hover:text-slate-200"
              title={link.originalUrl}
            >
              {formatUrl(link.originalUrl, 70)}
            </a>
          </div>

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-4 pl-10 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Created {timeAgo(link.createdAt)}
            </span>

            {link.lastClickedAt && (
              <span className="flex items-center gap-1">
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59"
                  />
                </svg>
                Last click {timeAgo(link.lastClickedAt)}
              </span>
            )}
          </div>
        </div>

        {/* Right side: click count */}
        <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
          <div className="flex items-center gap-2 rounded-lg bg-surface-200 px-3 py-2">
            <svg
              className="h-4 w-4 text-accent-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59"
              />
            </svg>
            <span className="text-lg font-bold text-white">
              {formatNumber(link.clicks)}
            </span>
            <span className="text-xs text-slate-400">
              click{link.clicks !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
