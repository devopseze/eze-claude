import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// VULN: Hardcoded JWT secret
const JWT_SECRET = "jwt_secret_1234";

// VULN: Weak password hashing (MD5)
function hashPassword(password: string): string {
  return crypto.createHash("md5").update(password).digest("hex");
}

// VULN: No rate limiting, no brute-force protection
export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  const hashed = hashPassword(password);

  // VULN: Timing attack — direct string comparison
  if (username === "admin" && hashed === "21232f297a57a5a743894a0e4a801fc3") {
    // VULN: Token contains sensitive info, no expiry
    const token = Buffer.from(
      JSON.stringify({ user: username, role: "admin", secret: JWT_SECRET })
    ).toString("base64");

    const response = NextResponse.json({ success: true, token });

    // VULN: Cookie missing HttpOnly, Secure, SameSite flags
    response.headers.set("Set-Cookie", `session=${token}; Path=/`);
    return response;
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
