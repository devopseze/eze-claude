import { NextRequest, NextResponse } from "next/server";

function isSafeRelativePath(url: string): boolean {
  return url.startsWith("/") && !url.startsWith("//") && !url.startsWith("/\\");
}

export async function GET(req: NextRequest) {
  const redirectUrl = req.nextUrl.searchParams.get("url");

  if (!redirectUrl || !isSafeRelativePath(redirectUrl)) {
    return NextResponse.json({ error: "Invalid redirect URL" }, { status: 400 });
  }

  return NextResponse.redirect(new URL(redirectUrl, req.nextUrl.origin));
}
