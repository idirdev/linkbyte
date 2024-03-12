import { NextRequest, NextResponse } from "next/server";
import { recordClick, getLinkByCode } from "@/lib/store";
import type { ApiError } from "@/lib/types";

/**
 * GET /api/redirect?code=XXXXX
 *
 * Looks up the short code, increments the click counter,
 * and returns the original URL for client-side redirect.
 *
 * Query parameters:
 *   - code (required): The short code to look up
 *
 * Returns:
 *   - 200 with { success: true, url: string } on success
 *   - 400 if code is missing
 *   - 404 if code does not exist
 *
 * Note: We return the URL as JSON rather than doing a server-side 302
 * redirect so the client (or middleware) can handle the redirect.
 * For direct browser redirects, see the middleware or catch-all route.
 */
export async function GET(
  request: NextRequest
): Promise<NextResponse<{ success: true; url: string } | ApiError>> {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");

    // Validate code parameter
    if (!code || typeof code !== "string" || code.trim().length === 0) {
      return NextResponse.json(
        {
          success: false as const,
          error: "Missing code parameter.",
          details: 'Please provide a "code" query parameter.',
        },
        { status: 400 }
      );
    }

    const trimmedCode = code.trim();

    // Check if the link exists first (for a better error message)
    const link = getLinkByCode(trimmedCode);
    if (!link) {
      return NextResponse.json(
        {
          success: false as const,
          error: "Link not found.",
          details: `No shortened URL found for code "${trimmedCode}".`,
        },
        { status: 404 }
      );
    }

    // Record the click and get the original URL
    const originalUrl = recordClick(trimmedCode);

    if (!originalUrl) {
      return NextResponse.json(
        {
          success: false as const,
          error: "Link not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true as const,
      url: originalUrl,
    });
  } catch (error) {
    console.error("[GET /api/redirect] Error:", error);
    return NextResponse.json(
      {
        success: false as const,
        error: "Internal server error.",
      },
      { status: 500 }
    );
  }
}
