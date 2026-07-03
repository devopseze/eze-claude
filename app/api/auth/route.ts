import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createSessionToken } from "@/lib/session";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD_SALT = "f15405b9f4bcbe742c328498e929939a";
const ADMIN_PASSWORD_HASH =
  "d399a0b649136e6a302fcf5766bfc2b6951a0072ff860ec8a906b871273570a22155b4cc0612cd8be9d836260cd3ec8f7e7c38efae9517ec2c1d1e90ae6a1ed6";

function verifyPassword(password: string): boolean {
  const derived = crypto.scryptSync(password, Buffer.from(ADMIN_PASSWORD_SALT, "hex"), 64);
  const expected = Buffer.from(ADMIN_PASSWORD_HASH, "hex");
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username !== ADMIN_USERNAME ||
    !verifyPassword(password)
  ) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = createSessionToken(username, "admin");
  const response = NextResponse.json({ success: true });
  response.headers.set(
    "Set-Cookie",
    `session=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=3600`
  );
  return response;
}
