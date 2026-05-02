import { NextResponse } from "next/server";

export async function POST() {
  // GitHub API方式に変更済みのため、保存時に自動でVercelデプロイが走ります
  return NextResponse.json({ ok: true, message: "コンテンツ編集画面から保存するとVercelに自動反映されます（約2〜3分）" });
}
