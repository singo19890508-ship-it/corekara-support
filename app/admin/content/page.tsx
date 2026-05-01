"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

type SiteContent = {
  hero: {
    badge: string;
    title1: string;
    titleHighlight: string;
    title2: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    heroImage: string;
    heroBadge: string;
  };
  features: { title: string; desc: string; img: string }[];
  pricing: {
    duration: string;
    price: number;
    note: string;
    points: string[];
    image: string;
  };
  therapistCta: {
    title: string;
    desc: string;
    buttonText: string;
    bgImage: string;
  };
};

export default function ContentAdminPage() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [activeTab, setActiveTab] = useState<"hero" | "features" | "pricing" | "cta">("hero");

  useEffect(() => {
    fetch("/api/admin/content").then((r) => r.json()).then(setContent);
  }, []);

  async function handleSave() {
    if (!content) return;
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    setSaving(false);
    setMsg(res.ok ? "保存しました ✅" : "エラーが発生しました");
  }

  function updateHero(field: string, value: string) {
    if (!content) return;
    setContent({ ...content, hero: { ...content.hero, [field]: value } });
  }

  function updateFeature(idx: number, field: string, value: string) {
    if (!content) return;
    const features = [...content.features];
    features[idx] = { ...features[idx], [field]: value };
    setContent({ ...content, features });
  }

  function updatePricing(field: string, value: string | number | string[]) {
    if (!content) return;
    setContent({ ...content, pricing: { ...content.pricing, [field]: value } });
  }

  function updateCta(field: string, value: string) {
    if (!content) return;
    setContent({ ...content, therapistCta: { ...content.therapistCta, [field]: value } });
  }

  if (!content) return <div className="p-8 text-gray-500">読み込み中...</div>;

  const tabs = [
    { id: "hero", label: "🏠 ヒーロー" },
    { id: "features", label: "✨ 特徴" },
    { id: "pricing", label: "💴 料金" },
    { id: "cta", label: "📢 CTA" },
  ] as const;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">コンテンツ編集</h1>
          <p className="text-gray-500 text-sm mt-1">トップページの文章・画像を編集できます</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-therapy-600 hover:bg-therapy-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors disabled:opacity-50"
        >
          {saving ? "保存中..." : "💾 保存する"}
        </button>
      </div>

      {msg && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">{msg}</div>}

      {/* タブ */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-therapy-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-therapy-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ヒーロー */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <Field label="バッジテキスト" value={content.hero.badge} onChange={(v) => updateHero("badge", v)} />
          <Field label="タイトル（行1）" value={content.hero.title1} onChange={(v) => updateHero("title1", v)} />
          <Field label="タイトル（ハイライト部分）" value={content.hero.titleHighlight} onChange={(v) => updateHero("titleHighlight", v)} />
          <Field label="タイトル（行2）" value={content.hero.title2} onChange={(v) => updateHero("title2", v)} />
          <TextareaField label="説明文" value={content.hero.description} onChange={(v) => updateHero("description", v)} />
          <Field label="ボタン（メイン）" value={content.hero.ctaPrimary} onChange={(v) => updateHero("ctaPrimary", v)} />
          <Field label="ボタン（サブ）" value={content.hero.ctaSecondary} onChange={(v) => updateHero("ctaSecondary", v)} />
          <ImageField label="ヒーロー画像URL" value={content.hero.heroImage} onChange={(v) => updateHero("heroImage", v)} />
          <Field label="画像バッジテキスト" value={content.hero.heroBadge} onChange={(v) => updateHero("heroBadge", v)} />
        </div>
      )}

      {/* 特徴 */}
      {activeTab === "features" && (
        <div className="space-y-4">
          {content.features.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <h3 className="font-bold text-gray-700">特徴カード {i + 1}</h3>
              <Field label="タイトル" value={f.title} onChange={(v) => updateFeature(i, "title", v)} />
              <TextareaField label="説明文" value={f.desc} onChange={(v) => updateFeature(i, "desc", v)} />
              <ImageField label="画像URL" value={f.img} onChange={(v) => updateFeature(i, "img", v)} />
            </div>
          ))}
        </div>
      )}

      {/* 料金 */}
      {activeTab === "pricing" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <Field label="時間" value={content.pricing.duration} onChange={(v) => updatePricing("duration", v)} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">料金（円）</label>
            <input
              type="number"
              value={content.pricing.price}
              onChange={(e) => updatePricing("price", Number(e.target.value))}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
            />
          </div>
          <Field label="注記" value={content.pricing.note} onChange={(v) => updatePricing("note", v)} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">特典ポイント（1行ずつ編集）</label>
            {content.pricing.points.map((p, i) => (
              <input
                key={i}
                value={p}
                onChange={(e) => {
                  const pts = [...content.pricing.points];
                  pts[i] = e.target.value;
                  updatePricing("points", pts);
                }}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-therapy-400"
              />
            ))}
          </div>
          <ImageField label="サイド画像URL" value={content.pricing.image} onChange={(v) => updatePricing("image", v)} />
        </div>
      )}

      {/* CTA */}
      {activeTab === "cta" && (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <Field label="タイトル" value={content.therapistCta.title} onChange={(v) => updateCta("title", v)} />
          <TextareaField label="説明文" value={content.therapistCta.desc} onChange={(v) => updateCta("desc", v)} />
          <Field label="ボタンテキスト" value={content.therapistCta.buttonText} onChange={(v) => updateCta("buttonText", v)} />
          <ImageField label="背景画像URL" value={content.therapistCta.bgImage} onChange={(v) => updateCta("bgImage", v)} />
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
      />
    </div>
  );
}

function TextareaField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400 resize-none"
      />
    </div>
  );
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-therapy-400"
        placeholder="/images/generated/xxx.png"
      />
      {value && (
        <div className="mt-2 relative h-24 w-40 rounded-xl overflow-hidden bg-gray-100">
          <Image src={value} alt="preview" fill className="object-cover" />
        </div>
      )}
    </div>
  );
}
