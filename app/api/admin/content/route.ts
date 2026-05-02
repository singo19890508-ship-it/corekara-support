import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const OWNER = "singo19890508-ship-it";
const REPO = "corekara-support";
const FILE_PATH = "src/data/site-content.json";
const LOCAL_PATH = path.join(process.cwd(), FILE_PATH);

async function githubUpdateFile(content: string) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN が設定されていません");

  // 現在のSHAを取得
  const getRes = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`,
    { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.v3+json" } }
  );
  if (!getRes.ok) throw new Error("ファイルのSHA取得失敗");
  const { sha } = await getRes.json();

  // ファイル更新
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
        message: "content: 管理画面からコンテンツ更新",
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

export async function GET() {
  const data = JSON.parse(fs.readFileSync(LOCAL_PATH, "utf-8"));
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const content = JSON.stringify(body, null, 2);

  // ローカルにも保存（dev環境用）
  try { fs.writeFileSync(LOCAL_PATH, content); } catch {}

  // GitHub API経由で更新（本番環境）
  try {
    await githubUpdateFile(content);
    return NextResponse.json({ ok: true, message: "保存しました。約2〜3分で本番に反映されます。" });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
