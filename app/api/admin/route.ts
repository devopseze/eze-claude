import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie, verifySessionToken } from "@/lib/session";

interface UserRecord {
  id: number;
  username: string;
  role: string;
}

const users: UserRecord[] = [
  { id: 1, username: "admin", role: "admin" },
  { id: 2, username: "john", role: "user" },
  { id: 3, username: "jane", role: "user" },
];

function requireAdmin(req: NextRequest) {
  const session = verifySessionToken(getSessionCookie(req.headers.get("cookie")));
  return session && session.role === "admin" ? session : null;
}

export async function GET(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  if (typeof body.username !== "string" || body.username.trim() === "") {
    return NextResponse.json({ error: "username is required" }, { status: 400 });
  }

  const newUser: UserRecord = {
    id: users.length + 1,
    username: body.username,
    role: "user",
  };

  return NextResponse.json({ created: newUser });
}
