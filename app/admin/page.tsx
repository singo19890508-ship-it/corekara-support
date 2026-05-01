"use client";
import Link from "next/link";
import { useState } from "react";

export default function AdminDashboard() {
  const [pushing, setPushing] = useState(false);
  const [pushMsg, setPushMsg] = useState("");

  async function handleGitPush() {
    setPushing(true);
    setPushMsg("");
    const res = await fetch("/api/admin/git-push", { method: "POST" });
    const data = await res.json();
    setPushMsg(data.message || data.error || "完了");
    setPushing(false);
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">ダッシュボード</h1>
        <p className="text-gray-500 mt-1">コレカラサポート 管理画面</p>
      </div>

      {/* クイックアクション */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Link
          href="/admin/therapists"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-3">👤</div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">セラピスト管理</h2>
          <p className="text-sm text-gray-500">名前・写真・専門分野・料金を編集。新しいセラピストの追加・削除も。</p>
        </Link>
        <Link
          href="/admin/content"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-3">✏️</div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">コンテンツ編集</h2>
          <p className="text-sm text-gray-500">トップページの文章・画像URLを編集。ヒーロー文言・特徴カードなど。</p>
        </Link>
      </div>

      {/* 本番反映ボタン */}
      <div className="bg-therapy-50 border border-therapy-200 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-therapy-800 mb-2">🚀 本番環境に反映する</h2>
        <p className="text-sm text-therapy-600 mb-4">
          管理画面での変更を保存後、このボタンを押すと約2〜3分で corekara-support.com に反映されます。
        </p>
        <button
          onClick={handleGitPush}
          disabled={pushing}
          className="bg-therapy-600 hover:bg-therapy-700 text-white font-bold px-6 py-3 rounded-xl transition-colors disabled:opacity-50"
        >
          {pushing ? "反映中..." : "本番に反映する"}
        </button>
        {pushMsg && (
          <p className="mt-3 text-sm font-medium text-therapy-700">✅ {pushMsg}</p>
        )}
      </div>
    </div>
  );
}
