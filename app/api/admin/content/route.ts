import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "src/data/site-content.json");

export async function GET() {
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  fs.writeFileSync(DATA_PATH, JSON.stringify(body, null, 2));
  return NextResponse.json({ ok: true });
}
