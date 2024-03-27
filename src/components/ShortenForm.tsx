"use client";

import { useState, useCallback, useRef } from "react";
import CopyButton from "./CopyButton";
import type { Link } from "@/lib/types";

interface ShortenFormProps {
  /** Called after a link is successfully created */
  onLinkCreated?: (link: Link) => void;
}

export default function ShortenForm({ onLinkCreated }: ShortenFormProps) {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [showCustomCode, setShowCustomCode] = useState(false);
  const [result, setResult] = useState<Link | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text.trim());
      setError(null);
      inputRef.current?.focus();
    } catch {
      // Clipboard API may not be available
      inputRef.current?.focus();
    }
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setResult(null);

      const trimmedUrl = url.trim();
      if (!trimmedUrl) {
        setError("Please enter a URL to shorten.");
        return;
      }

      // Quick client-side validation
      if (!/^https?:\/\//i.test(trimmedUrl)) {
        setError("URL must start with http:// or https://");
        return;
      }

      setLoading(true);

      try {
        const payload: { url: string; customCode?: string } = {
          url: trimmedUrl,
        };
        if (showCustomCode && customCode.trim()) {
          payload.customCode = customCode.trim();
        }

        const res = await fetch("/api/shorten", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          setError(data.details || data.error || "Failed to shorten URL.");
          return;
        }

        setResult(data.link);
        setUrl("");
        setCustomCode("");
        onLinkCreated?.(data.link);
      } catch {
        setError("Network error. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    },
    [url, customCode, showCustomCode, onLinkCreated]
  );

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* URL Input row */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError(null);
              }}
              placeholder="Paste your long URL here..."
              className="input-field pr-20 font-mono text-sm"
              disabled={loading}
              autoFocus
            />
            <button
              type="button"
              onClick={handlePaste}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-surface-400 bg-surface-200 px-3 py-1.5 text-xs font-medium text-slate-400 transition-all hover:border-brand-500/30 hover:text-slate-200"
              title="Paste from clipboard"
            >
              Paste
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="btn-primary min-w-[140px] whitespace-nowrap"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Shortening...
              </span>
            ) : (
              <span className="flex items-center gap-2">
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
                    d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-6.364-6.364L4.5 8.25a4.5 4.5 0 001.242 7.244"
                  />
                </svg>
                Shorten
              </span>
            )}
          </button>
        </div>

        {/* Custom code toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowCustomCode(!showCustomCode)}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-300"
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform ${showCustomCode ? "rotate-90" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
            Custom short code (optional)
          </button>

          {showCustomCode && (
            <div className="mt-2 animate-fade-in">
              <input
                type="text"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                placeholder="e.g. my-link"
                className="input-field max-w-xs font-mono text-sm"
                maxLength={20}
                disabled={loading}
              />
              <p className="mt-1 text-xs text-slate-500">
                3-20 characters. Letters, numbers, and hyphens only.
              </p>
            </div>
          )}
        </div>
      </form>

      {/* Error message */}
      {error && (
        <div className="mt-4 animate-fade-in rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
          <p className="flex items-center gap-2 text-sm text-red-400">
            <svg
              className="h-4 w-4 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
            {error}
          </p>
        </div>
      )}

      {/* Success result */}
      {result && (
        <div className="mt-4 animate-slide-up rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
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
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Link created successfully!
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1 overflow-hidden rounded-lg border border-surface-400 bg-surface/80 px-4 py-2.5">
              <p className="truncate font-mono text-sm text-brand-400">
                {result.shortUrl}
              </p>
            </div>
            <CopyButton text={result.shortUrl} label="Copy" />
          </div>

          <p className="mt-2 truncate text-xs text-slate-500">
            Redirects to: {result.originalUrl}
          </p>
        </div>
      )}
    </div>
  );
}
