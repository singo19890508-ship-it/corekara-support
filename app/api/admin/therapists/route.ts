import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const OWNER = "singo19890508-ship-it";
const REPO = "corekara-support";
const FILE_PATH = "src/data/therapists.json";
const LOCAL_PATH = path.join(process.cwd(), FILE_PATH);

async function githubUpdateFile(content: string) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN が設定されていません");

  const getRes = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`,
    { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.v3+json" } }
  );
  if (!getRes.ok) throw new Error("ファイルのSHA取得失敗");
  const { sha } = await getRes.json();

  const updateRes = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "content: 管理画面からセラピスト情報更新",
        content: Buffer.from(content).toString("base64"),
        sha,
      }),
    }
  );
  if (!updateRes.ok) {
    const err = await updateRes.text();
    throw new Error(`GitHub API エラー: ${err}`);
  }
}

async function readData() {
  return JSON.parse(fs.readFileSync(LOCAL_PATH, "utf-8"));
}

async function writeData(data: unknown) {
  const content = JSON.stringify(data, null, 2);
  try { fs.writeFileSync(LOCAL_PATH, content); } catch {}
  await githubUpdateFile(content);
}

export async function GET() {
  const data = await readData();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const data = await readData();
  const newTherapist = { id: String(Date.now()), ...body, published: true };
  data.push(newTherapist);
  try {
    await writeData(data);
    return NextResponse.json({ ok: true, id: newTherapist.id });
  } catch (e: unknown) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const data = await readData();
  const idx = data.findIndex((t: { id: string }) => t.id === body.id);
  if (idx === -1) return NextResponse.json({ error: "not found" }, { status: 404 });
  data[idx] = { ...data[idx], ...body };
  try {
    await writeData(data);
    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const data = await readData();
  const filtered = data.filter((t: { id: string }) => t.id !== id);
  try {
    await writeData(filtered);
    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
