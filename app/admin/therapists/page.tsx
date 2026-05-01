"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

type Therapist = {
  id: string;
  name: string;
  type: string;
  area: string;
  specialties: string[];
  style: string;
  price: number;
  rating: number;
  reviews: number;
  img: string;
  bio: string;
  published: boolean;
};

const EMPTY: Omit<Therapist, "id"> = {
  name: "",
  type: "鍼灸師",
  area: "鹿児島市",
  specialties: [],
  style: "やさしい系・会話あり",
  price: 5000,
  rating: 5.0,
  reviews: 0,
  img: "",
  bio: "",
  published: true,
};

const TYPES = ["鍼灸師", "マッサージ指圧師", "整体師", "カイロプラクター", "エステティシャン", "アロマセラピスト", "リフレクソロジスト", "その他"];

export default function TherapistsAdminPage() {
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [editing, setEditing] = useState<Therapist | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/admin/therapists");
    setTherapists(await res.json());
  }

  useEffect(() => { load(); }, []);

  function openNew() {
    setEditing({ id: "", ...EMPTY });
    setIsNew(true);
    setMsg("");
  }

  function openEdit(t: Therapist) {
    setEditing({ ...t });
    setIsNew(false);
    setMsg("");
  }

  function handleChange(field: keyof Therapist, value: string | number | boolean | string[]) {
    if (!editing) return;
    setEditing({ ...editing, [field]: value });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    const method = isNew ? "POST" : "PUT";
    const body = isNew ? { ...editing } : editing;
    const res = await fetch("/api/admin/therapists", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      setMsg("保存しました ✅");
      await load();
      setEditing(null);
    } else {
      setMsg("エラーが発生しました");
    }
    setSaving(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("削除しますか？")) return;
    await fetch("/api/admin/therapists", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await load();
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">セラピスト管理</h1>
          <p className="text-gray-500 text-sm mt-1">{therapists.length}名登録中</p>
        </div>
        <button
          onClick={openNew}
          className="bg-therapy-600 hover:bg-therapy-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
        >
          ＋ セラピストを追加
        </button>
      </div>

      {msg && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">{msg}</div>}

      {/* 一覧 */}
      <div className="space-y-3">
        {therapists.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-therapy-100 shrink-0">
              {t.img ? (
                <Image src={t.img} alt={t.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-therapy-400 text-xl font-bold">{t.name[0]}</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-therapy-600 bg-therapy-50 px-2 py-0.5 rounded-full">{t.type}</span>
                <h3 className="font-bold text-gray-900">{t.name}</h3>
                <span className="text-xs text-gray-400">📍{t.area}</span>
                {!t.published && <span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">非公開</span>}
              </div>
              <p className="text-sm text-gray-500 mt-0.5 truncate">{t.specialties.join("・")} / ★{t.rating} ({t.reviews}件)</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => openEdit(t)}
                className="text-sm text-therapy-600 hover:text-therapy-800 border border-therapy-200 px-3 py-1.5 rounded-lg transition-colors"
              >
                編集
              </button>
              <button
                onClick={() => handleDelete(t.id)}
                className="text-sm text-red-400 hover:text-red-600 border border-red-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                削除
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 編集モーダル */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-10 px-4 pb-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{isNew ? "セラピストを追加" : "セラピストを編集"}</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">名前</label>
                  <input
                    value={editing.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">種別</label>
                  <select
                    value={editing.type}
                    onChange={(e) => handleChange("type", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  >
                    {TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">エリア</label>
                  <input
                    value={editing.area}
                    onChange={(e) => handleChange("area", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">スタイル</label>
                  <select
                    value={editing.style}
                    onChange={(e) => handleChange("style", e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  >
                    <option>やさしい系・会話あり</option>
                    <option>しっかり系・静かに集中</option>
                    <option>フレンドリー・明るい雰囲気</option>
                    <option>プロフェッショナル・丁寧</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">得意分野（カンマ区切り）</label>
                <input
                  value={editing.specialties.join(",")}
                  onChange={(e) => handleChange("specialties", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  placeholder="例: 腰痛,肩こり,スポーツ"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">料金（60分）</label>
                  <input
                    type="number"
                    value={editing.price}
                    onChange={(e) => handleChange("price", Number(e.target.value))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">評価</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={editing.rating}
                    onChange={(e) => handleChange("rating", Number(e.target.value))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">レビュー件数</label>
                  <input
                    type="number"
                    value={editing.reviews}
                    onChange={(e) => handleChange("reviews", Number(e.target.value))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">プロフィール写真URL</label>
                <input
                  value={editing.img}
                  onChange={(e) => handleChange("img", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
                  placeholder="/images/generated/profile-xxx.png"
                />
                {editing.img && (
                  <div className="mt-2 relative w-16 h-16 rounded-xl overflow-hidden">
                    <Image src={editing.img} alt="preview" fill className="object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">自己紹介文</label>
                <textarea
                  rows={3}
                  value={editing.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400 resize-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="published"
                  checked={editing.published}
                  onChange={(e) => handleChange("published", e.target.checked)}
                  className="w-4 h-4 text-therapy-600"
                />
                <label htmlFor="published" className="text-sm font-medium text-gray-700">公開する</label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-therapy-600 hover:bg-therapy-700 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
              >
                {saving ? "保存中..." : "保存する"}
              </button>
              <button
                onClick={() => setEditing(null)}
                className="px-6 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
