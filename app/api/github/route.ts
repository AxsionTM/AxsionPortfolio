import { NextResponse } from "next/server";
import { getGitHubActivity } from "@/lib/github";

export async function GET() {
  try {
    const data = await getGitHubActivity();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "GitHub data is temporarily unavailable" },
      { status: 502 }
    );
  }
}
