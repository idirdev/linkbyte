import { customAlphabet } from "nanoid";

/**
 * Generate a short code for a URL.
 *
 * Uses nanoid with a custom alphabet (no ambiguous characters like 0/O, 1/l/I)
 * to produce URL-safe codes of the specified length.
 */
const alphabet =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
const generateNanoId = customAlphabet(alphabet, 7);

export function generateCode(length: number = 7): string {
  if (length < 4 || length > 20) {
    throw new Error("Code length must be between 4 and 20 characters.");
  }
  const gen = customAlphabet(alphabet, length);
  return gen();
}

/**
 * Generate a default-length code (7 chars).
 */
export function generateDefaultCode(): string {
  return generateNanoId();
}

/**
 * Validate a URL string. Returns true if it is a valid HTTP(S) URL.
 */
export function isValidUrl(input: string): boolean {
  if (!input || typeof input !== "string") return false;

  // Must start with http:// or https://
  if (!/^https?:\/\//i.test(input)) return false;

  try {
    const url = new URL(input);
    // Must have a real hostname with at least one dot (no "http://foo")
    if (!url.hostname.includes(".")) return false;
    // Block localhost and private IPs for safety
    const hostname = url.hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname.startsWith("127.") ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("10.") ||
      hostname === "0.0.0.0"
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate a custom short code.
 * Must be 3-20 characters, alphanumeric plus hyphens.
 */
export function isValidCustomCode(code: string): boolean {
  return /^[a-zA-Z0-9\-]{3,20}$/.test(code);
}

/**
 * Truncate a URL for display, keeping the domain and a portion of the path.
 */
export function formatUrl(url: string, maxLength: number = 60): string {
  if (!url) return "";
  if (url.length <= maxLength) return url;

  try {
    const parsed = new URL(url);
    const domain = parsed.hostname.replace(/^www\./, "");
    const path = parsed.pathname + parsed.search;

    if (domain.length >= maxLength - 5) {
      return domain.slice(0, maxLength - 3) + "...";
    }

    const availableForPath = maxLength - domain.length - 8; // "https://" overhead
    if (path.length > availableForPath && availableForPath > 5) {
      return `${domain}${path.slice(0, availableForPath)}...`;
    }

    return `${domain}${path}`;
  } catch {
    return url.slice(0, maxLength - 3) + "...";
  }
}

/**
 * Convert a date string/Date to a human-readable relative time.
 */
export function timeAgo(date: string | Date): string {
  const now = new Date();
  const then = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 0) return "just now";

  const intervals: Array<{ label: string; seconds: number }> = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}

/**
 * Format a number with comma separators (e.g., 1234 -> "1,234").
 */
export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

/**
 * Extract the domain from a URL for display.
 */
export function extractDomain(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Get the base URL from the request or fall back to env/localhost.
 */
export function getBaseUrl(requestUrl?: string): string {
  if (requestUrl) {
    try {
      const parsed = new URL(requestUrl);
      return `${parsed.protocol}//${parsed.host}`;
    } catch {
      // fall through
    }
  }

  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }

  return "http://localhost:3000";
}
