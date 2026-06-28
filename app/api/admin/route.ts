import { NextRequest, NextResponse } from "next/server";

// VULN: No authentication or authorization check
export async function GET(req: NextRequest) {
  // VULN: Sensitive data exposed — returns all user data including passwords
  const users = [
    { id: 1, username: "admin", password: "admin123", role: "admin", ssn: "123-45-6789" },
    { id: 2, username: "john", password: "password1", role: "user", ssn: "987-65-4321" },
    { id: 3, username: "jane", password: "qwerty", role: "user", ssn: "555-12-3456" },
  ];

  // VULN: Missing security headers (no Content-Security-Policy, X-Frame-Options, etc.)
  return NextResponse.json({ users });
}

// VULN: Mass assignment — blindly assigns all request fields to user object
export async function POST(req: NextRequest) {
  const body = await req.json();

  // Attacker can set role: "admin" freely
  const newUser = {
    id: Math.random(),
    ...body,
  };

  return NextResponse.json({ created: newUser });
}
