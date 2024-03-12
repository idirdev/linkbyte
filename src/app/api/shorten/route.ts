import { NextRequest, NextResponse } from "next/server";
import { createLink, codeExists } from "@/lib/store";
import {
  isValidUrl,
  isValidCustomCode,
  generateDefaultCode,
  getBaseUrl,
} from "@/lib/utils";
import type { ShortenResponse, ApiError } from "@/lib/types";

/**
 * POST /api/shorten
 *
 * Creates a shortened URL. Accepts JSON body:
 *   { url: string, customCode?: string }
 *
 * - Validates the URL (must be valid HTTP/HTTPS, not localhost)
 * - Generates or validates a short code
 * - Stores the link in the in-memory store
 * - Returns the full shortened URL
 */
export async function POST(
  request: NextRequest
): Promise<NextResponse<ShortenResponse | ApiError>> {
  try {
    // Parse request body
    let body: { url?: string; customCode?: string };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false as const, error: "Invalid JSON in request body." },
        { status: 400 }
      );
    }

    const { url, customCode } = body;

    // Validate URL presence
    if (!url || typeof url !== "string") {
      return NextResponse.json(
        {
          success: false as const,
          error: "URL is required.",
          details: 'Please provide a "url" field in the request body.',
        },
        { status: 400 }
      );
    }

    // Trim and validate URL format
    const trimmedUrl = url.trim();

    if (!isValidUrl(trimmedUrl)) {
      return NextResponse.json(
        {
          success: false as const,
          error: "Invalid URL.",
          details:
            "URL must start with http:// or https:// and point to a valid public domain.",
        },
        { status: 400 }
      );
    }

    // Determine the short code
    let code: string;

    if (customCode && typeof customCode === "string") {
      const trimmedCode = customCode.trim();

      if (!isValidCustomCode(trimmedCode)) {
        return NextResponse.json(
          {
            success: false as const,
            error: "Invalid custom code.",
            details:
              "Custom code must be 3-20 characters, using only letters, numbers, and hyphens.",
          },
          { status: 400 }
        );
      }

      if (codeExists(trimmedCode)) {
        return NextResponse.json(
          {
            success: false as const,
            error: "Code already taken.",
            details: `The code "${trimmedCode}" is already in use. Please choose a different one.`,
          },
          { status: 409 }
        );
      }

      code = trimmedCode;
    } else {
      // Generate a unique code, retry up to 10 times on collision
      let attempts = 0;
      code = generateDefaultCode();
      while (codeExists(code) && attempts < 10) {
        code = generateDefaultCode();
        attempts++;
      }
      if (codeExists(code)) {
        return NextResponse.json(
          {
            success: false as const,
            error: "Could not generate a unique code. Please try again.",
          },
          { status: 500 }
        );
      }
    }

    // Build the base URL from the incoming request
    const baseUrl = getBaseUrl(request.url);

    // Create and store the link
    const link = createLink(code, trimmedUrl, baseUrl);

    return NextResponse.json(
      { success: true as const, link },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/shorten] Error:", error);

    const message =
      error instanceof Error ? error.message : "Internal server error.";

    return NextResponse.json(
      { success: false as const, error: message },
      { status: 500 }
    );
  }
}
