"use client";

import { useCallback } from "react";
import ShortenForm from "@/components/ShortenForm";
import LinkList from "@/components/LinkList";
import { useLinks } from "@/hooks/useLinks";
import { formatNumber } from "@/lib/utils";
import type { Link } from "@/lib/types";

export default function HomePage() {
  const { links, totalLinks, totalClicks, loading, refresh } = useLinks();

  const handleLinkCreated = useCallback(
    (_link: Link) => {
      refresh();
    },
    [refresh]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero section */}
      <section className="mb-16 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-4 py-1.5 text-xs font-medium text-brand-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          Free & Open Source URL Shortener
        </div>

        <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Shorten URLs.{" "}
          <span className="gradient-text">Track Clicks.</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
          Transform long, messy links into clean, trackable short URLs.
          Built-in analytics show you exactly how your links perform.
        </p>

        {/* Stats badges */}
        {(totalLinks > 0 || totalClicks > 0) && (
          <div className="mt-8 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 rounded-lg bg-surface-50 px-4 py-2">
              <svg
                className="h-4 w-4 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-6.364-6.364L4.5 8.25a4.5 4.5 0 001.242 7.244"
                />
              </svg>
              <span className="text-sm font-semibold text-white">
                {formatNumber(totalLinks)}
              </span>
              <span className="text-xs text-slate-500">links</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-surface-50 px-4 py-2">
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
              <span className="text-sm font-semibold text-white">
                {formatNumber(totalClicks)}
              </span>
              <span className="text-xs text-slate-500">total clicks</span>
            </div>
          </div>
        )}
      </section>

      {/* Shorten form */}
      <section className="mx-auto mb-16 max-w-2xl">
        <div className="glow-border rounded-xl p-6">
          <ShortenForm onLinkCreated={handleLinkCreated} />
        </div>
      </section>

      {/* Features grid */}
      <section className="mb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card-hover">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10">
              <svg
                className="h-5 w-5 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-white">Instant Shortening</h3>
            <p className="mt-1 text-sm text-slate-400">
              Paste any URL and get a short link in milliseconds. No signup required.
            </p>
          </div>

          <div className="card-hover">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/10">
              <svg
                className="h-5 w-5 text-accent-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-white">Click Analytics</h3>
            <p className="mt-1 text-sm text-slate-400">
              Track every click with real-time analytics. See which links perform best.
            </p>
          </div>

          <div className="card-hover">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
              <svg
                className="h-5 w-5 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-white">Custom Codes</h3>
            <p className="mt-1 text-sm text-slate-400">
              Choose your own custom short codes for branded, memorable links.
            </p>
          </div>
        </div>
      </section>

      {/* Recent links */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Recent Links</h2>
          <a
            href="/dashboard"
            className="flex items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
          >
            View all
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>

        <LinkList
          links={links.slice(0, 5)}
          loading={loading}
        />
      </section>
    </div>
  );
}
