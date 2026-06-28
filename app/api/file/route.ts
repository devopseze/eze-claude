import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// VULN: Path traversal — no sanitization of user-supplied path
export async function GET(req: NextRequest) {
  const filePath = req.nextUrl.searchParams.get("path") || "";

  // VULN: Allows reading any file on the server (e.g. ?path=../../etc/passwd)
  const fullPath = path.join("/var/app/uploads", filePath);

  try {
    const content = fs.readFileSync(fullPath, "utf-8");
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}

// VULN: Insecure deserialization — eval on user input
export async function POST(req: NextRequest) {
  const body = await req.text();

  // VULN: eval() on untrusted input — arbitrary code execution
  const result = eval(`(${body})`);

  return NextResponse.json({ result });
}
