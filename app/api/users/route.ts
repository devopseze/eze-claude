import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./users.db");
const DATA_DIR = path.resolve("/var/data");

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username");

  return new Promise<NextResponse>((resolve) => {
    db.all(
      "SELECT * FROM users WHERE username = ?",
      [username],
      (err: Error | null, rows: unknown[]) => {
        if (err) {
          resolve(NextResponse.json({ error: err.message }, { status: 500 }));
        } else {
          resolve(NextResponse.json({ users: rows }));
        }
      }
    );
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const filename = body.filename;

  if (typeof filename !== "string" || filename !== path.basename(filename)) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const fullPath = path.join(DATA_DIR, filename);

  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
