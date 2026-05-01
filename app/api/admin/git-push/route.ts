import { NextResponse } from "next/server";
import { execSync } from "child_process";

export async function POST() {
  try {
    execSync("git add src/data/therapists.json src/data/site-content.json", { cwd: process.cwd() });
    execSync('git commit -m "content: 管理画面から更新"', { cwd: process.cwd() });
    execSync("git push origin main", { cwd: process.cwd() });
    return NextResponse.json({ ok: true, message: "本番環境に反映しました（約2〜3分で反映）" });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes("nothing to commit")) {
      return NextResponse.json({ ok: true, message: "変更なし（既に最新）" });
    }
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
