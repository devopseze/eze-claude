import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.resolve("/var/app/uploads");

export async function GET(req: NextRequest) {
  const filePath = req.nextUrl.searchParams.get("path") || "";
  const fullPath = path.resolve(UPLOADS_DIR, filePath);

  if (fullPath !== UPLOADS_DIR && !fullPath.startsWith(UPLOADS_DIR + path.sep)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  try {
    const content = fs.readFileSync(fullPath, "utf-8");
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();

  let result: unknown;
  try {
    result = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  return NextResponse.json({ result });
}
