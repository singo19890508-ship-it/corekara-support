import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "src/data/therapists.json");

export async function GET() {
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  const newId = String(Date.now());
  const newTherapist = { id: newId, ...body, published: true };
  data.push(newTherapist);
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
  return NextResponse.json({ ok: true, id: newId });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  const idx = data.findIndex((t: { id: string }) => t.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "not found" }, { status: 404 });
  data[idx] = { ...data[idx], ...body };
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  const filtered = data.filter((t: { id: string }) => t.id !== id);
  fs.writeFileSync(DATA_PATH, JSON.stringify(filtered, null, 2));
  return NextResponse.json({ ok: true });
}
