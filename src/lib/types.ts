/**
 * Core link entity stored in the data layer.
 */
export interface Link {
  /** Unique identifier (same as the short code) */
  id: string;
  /** The short code used in the URL, e.g. "Ab3xK9" */
  code: string;
  /** The original long URL that was shortened */
  originalUrl: string;
  /** Full short URL, e.g. "http://localhost:3000/Ab3xK9" */
  shortUrl: string;
  /** Total number of times this link has been clicked */
  clicks: number;
  /** ISO 8601 timestamp of when the link was created */
  createdAt: string;
  /** ISO 8601 timestamp of the most recent click, or null */
  lastClickedAt: string | null;
}

/**
 * Stats for a single link, extending the base Link with
 * additional analytics data.
 */
export interface LinkStats extends Link {
  /** Clicks grouped by date (YYYY-MM-DD) for charting */
  clicksByDate: Record<string, number>;
}

/**
 * Payload for the POST /api/shorten endpoint.
 */
export interface ShortenRequest {
  url: string;
  /** Optional custom code (3-20 alphanumeric chars) */
  customCode?: string;
}

/**
 * Successful response from POST /api/shorten.
 */
export interface ShortenResponse {
  success: true;
  link: Link;
}

/**
 * Error response shape used across all API endpoints.
 */
export interface ApiError {
  success: false;
  error: string;
  details?: string;
}

/**
 * Response from GET /api/stats.
 */
export interface StatsResponse {
  success: true;
  links: LinkStats[];
  totalLinks: number;
  totalClicks: number;
}

/**
 * A single data point for the clicks chart.
 */
export interface ChartDataPoint {
  /** The link code or label */
  name: string;
  /** Number of clicks */
  clicks: number;
  /** The original URL (for tooltip display) */
  url: string;
}

/**
 * Filter/sort options for the links list.
 */
export interface LinkFilter {
  search: string;
  sortBy: "newest" | "oldest" | "most-clicks" | "least-clicks";
}
