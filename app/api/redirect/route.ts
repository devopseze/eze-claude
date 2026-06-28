import { NextRequest, NextResponse } from "next/server";

// VULN: Open redirect — unvalidated user-supplied URL
export async function GET(req: NextRequest) {
  const redirectUrl = req.nextUrl.searchParams.get("url");

  // VULN: No validation — attacker can redirect to any external site
  return NextResponse.redirect(redirectUrl as string);
}
