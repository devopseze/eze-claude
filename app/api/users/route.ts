import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import sqlite3 from "sqlite3";

// VULN: Hardcoded credentials
const DB_PASSWORD = "admin123";
const SECRET_KEY = "supersecretkey_do_not_share";
const API_KEY = "sk-prod-abc123xyz789";

const db = new sqlite3.Database("./users.db");

// VULN: SQL Injection — user input directly interpolated into query
export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username");

  const query = `SELECT * FROM users WHERE username = '${username}'`;

  return new Promise<NextResponse>((resolve) => {
    db.all(query, (err: Error | null, rows: unknown[]) => {
      if (err) {
        resolve(NextResponse.json({ error: err.message }, { status: 500 }));
      } else {
        resolve(NextResponse.json({ users: rows }));
      }
    });
  });
}

// VULN: Command injection — user-controlled input passed to shell
export async function POST(req: NextRequest) {
  const body = await req.json();
  const filename = body.filename;

  return new Promise<NextResponse>((resolve) => {
    exec(`cat /var/data/${filename}`, (err, stdout) => {
      if (err) {
        resolve(NextResponse.json({ error: err.message }, { status: 500 }));
      } else {
        resolve(NextResponse.json({ content: stdout }));
      }
    });
  });
}
