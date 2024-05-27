import { describe, it, expect } from "vitest";
import {
  generateCode,
  generateDefaultCode,
  isValidUrl,
  isValidCustomCode,
  formatUrl,
  timeAgo,
  formatNumber,
  extractDomain,
  getBaseUrl,
} from "./utils";

describe("generateCode", () => {
  it("generates code of default length 7", () => {
    const code = generateCode(7);
    expect(code).toHaveLength(7);
  });
  it("generates code of custom length", () => {
    expect(generateCode(10)).toHaveLength(10);
    expect(generateCode(4)).toHaveLength(4);
  });
  it("throws for length below 4", () => {
    expect(() => generateCode(3)).toThrow();
  });
  it("throws for length above 20", () => {
    expect(() => generateCode(21)).toThrow();
  });
  it("uses only safe alphabet characters", () => {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    const code = generateCode(7);
    for (const char of code) {
      expect(alphabet).toContain(char);
    }
  });
});

describe("generateDefaultCode", () => {
  it("returns a 7-character string", () => {
    expect(generateDefaultCode()).toHaveLength(7);
  });
  it("generates unique codes", () => {
    const codes = new Set(Array.from({ length: 50 }, () => generateDefaultCode()));
    expect(codes.size).toBe(50);
  });
});

describe("isValidUrl", () => {
  it("accepts valid https URLs", () => {
    expect(isValidUrl("https://example.com")).toBe(true);
    expect(isValidUrl("https://github.com/idirdev/linkbyte")).toBe(true);
  });
  it("accepts valid http URLs", () => {
    expect(isValidUrl("http://example.com")).toBe(true);
  });
  it("rejects URLs without protocol", () => {
    expect(isValidUrl("example.com")).toBe(false);
  });
  it("rejects localhost", () => {
    expect(isValidUrl("http://localhost")).toBe(false);
    expect(isValidUrl("http://localhost:3000")).toBe(false);
  });
  it("rejects private IPs", () => {
    expect(isValidUrl("http://192.168.1.1")).toBe(false);
    expect(isValidUrl("http://10.0.0.1")).toBe(false);
  });
  it("rejects URLs without hostname dots", () => {
    expect(isValidUrl("http://foo")).toBe(false);
  });
  it("rejects empty string", () => {
    expect(isValidUrl("")).toBe(false);
  });
});

describe("isValidCustomCode", () => {
  it("accepts alphanumeric codes", () => {
    expect(isValidCustomCode("abc123")).toBe(true);
    expect(isValidCustomCode("my-link")).toBe(true);
  });
  it("rejects too short codes", () => {
    expect(isValidCustomCode("ab")).toBe(false);
  });
  it("rejects too long codes", () => {
    expect(isValidCustomCode("a".repeat(21))).toBe(false);
  });
  it("rejects special characters", () => {
    expect(isValidCustomCode("bad code!")).toBe(false);
    expect(isValidCustomCode("bad_code")).toBe(false);
  });
});

describe("formatUrl", () => {
  it("returns short URLs unchanged", () => {
    const url = "https://example.com";
    expect(formatUrl(url, 60)).toBe(url);
  });
  it("truncates long URLs", () => {
    const url = "https://example.com/" + "a".repeat(100);
    const result = formatUrl(url, 40);
    expect(result.length).toBeLessThanOrEqual(43); // allow ellipsis
  });
  it("handles empty string", () => {
    expect(formatUrl("")).toBe("");
  });
});

describe("timeAgo", () => {
  it("returns 'just now' for very recent dates", () => {
    expect(timeAgo(new Date())).toBe("just now");
  });
  it("returns minutes ago for recent dates", () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    expect(timeAgo(fiveMinutesAgo)).toContain("minute");
  });
  it("returns hours ago for older dates", () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 3600 * 1000);
    expect(timeAgo(twoHoursAgo)).toContain("hour");
  });
  it("returns days ago for day-old dates", () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400 * 1000);
    expect(timeAgo(twoDaysAgo)).toContain("day");
  });
  it("accepts string dates", () => {
    const result = timeAgo(new Date(Date.now() - 1000).toISOString());
    expect(typeof result).toBe("string");
  });
});

describe("formatNumber", () => {
  it("formats number with comma separators", () => {
    expect(formatNumber(1234)).toBe("1,234");
    expect(formatNumber(1000000)).toBe("1,000,000");
  });
  it("handles zero", () => {
    expect(formatNumber(0)).toBe("0");
  });
  it("handles three-digit numbers unchanged", () => {
    expect(formatNumber(999)).toBe("999");
  });
});

describe("extractDomain", () => {
  it("extracts domain from URL", () => {
    expect(extractDomain("https://www.example.com/path")).toBe("example.com");
  });
  it("removes www prefix", () => {
    expect(extractDomain("https://www.github.com")).toBe("github.com");
  });
  it("returns input for invalid URLs", () => {
    expect(extractDomain("not-a-url")).toBe("not-a-url");
  });
});

describe("getBaseUrl", () => {
  it("extracts base URL from full URL", () => {
    expect(getBaseUrl("https://example.com/some/path?q=1")).toBe("https://example.com");
  });
  it("falls back to env or localhost", () => {
    const result = getBaseUrl();
    expect(result).toMatch(/^https?:\/\//);
  });
});
