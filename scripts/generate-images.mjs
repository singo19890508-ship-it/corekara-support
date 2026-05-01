/**
 * コレカラサポート 画像生成スクリプト
 * Gemini API でサイト用画像15枚（サイト用10枚＋セラピスト顔写真5枚）を生成
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, "../public/images/generated");

const envPath = path.join(__dirname, "../.env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=(.+)/);
if (!apiKeyMatch) {
  console.error("❌ GEMINI_API_KEY が .env.local に見つかりません");
  process.exit(1);
}
const API_KEY = apiKeyMatch[1].trim();

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const prompts = [
  // ── サイト用画像（雰囲気・シーン） ──
  {
    filename: "01-hero-therapy.jpg",
    prompt:
      "A warm professional scene of a Japanese female acupuncturist in her 30s gently placing acupuncture needles on a relaxed female client lying on a treatment table, soft natural light from a window with white curtains, clean minimalist treatment room with light wooden accents and green plants, calm and healing atmosphere, photorealistic, warm tones",
  },
  {
    filename: "02-aroma-session.jpg",
    prompt:
      "A serene aromatherapy massage session in a cozy Japanese wellness studio, therapist's hands gently massaging a client's back, warm candlelight and diffuser mist in the background, essential oil bottles on a wooden tray, peaceful and luxurious atmosphere, soft golden hour lighting, photorealistic",
  },
  {
    filename: "03-seitai-session.jpg",
    prompt:
      "A professional Japanese male seitai therapist performing a gentle back adjustment on a female client on a modern treatment table, bright clean clinic room, minimalist Japanese interior design with bamboo and natural materials, trustworthy and calm expression, photorealistic",
  },
  {
    filename: "04-esthetic-session.jpg",
    prompt:
      "A Japanese esthetician in white uniform performing a facial treatment on a relaxed female client, modern beauty salon setting with soft white lighting, facial tools and natural skincare products arranged neatly on a tray, professional and luxurious atmosphere, photorealistic",
  },
  {
    filename: "05-consultation.jpg",
    prompt:
      "A warm and friendly consultation between a Japanese female therapist and a female client at a wooden café table, both smiling and engaged in conversation, therapist taking notes, indoor café setting with natural light and green plants, building trust and connection, photorealistic",
  },
  {
    filename: "06-treatment-room.jpg",
    prompt:
      "A beautifully designed Japanese wellness treatment room interior, wooden treatment table with crisp white linen, potted green plants, essential oil diffuser, soft indirect lighting, clean minimalist Japanese aesthetic, warm and inviting atmosphere, no people, photorealistic",
  },
  {
    filename: "07-reflexology.jpg",
    prompt:
      "Close-up of skilled Japanese therapist's hands performing foot reflexology massage on a client's feet, professional treatment setting, soft warm lighting, reflexology chart visible in background, caring and precise touch, photorealistic",
  },
  {
    filename: "08-relaxed-client.jpg",
    prompt:
      "A happy and relaxed Japanese woman in her 40s after a therapy session, sitting in a comfortable chair with a warm smile, wrapped in a soft white towel, holding a cup of herbal tea, wellness center interior, natural light, feeling of wellbeing and renewal, photorealistic",
  },
  {
    filename: "09-kagoshima-wellness.jpg",
    prompt:
      "A peaceful outdoor wellness scene in Kagoshima Japan, a woman doing gentle stretching exercises in a serene Japanese garden with Sakurajima volcano visible in the soft background, morning light, green nature, sense of health and harmony, photorealistic",
  },
  {
    filename: "10-hands-healing.jpg",
    prompt:
      "An artistic close-up photograph of a therapist's warm caring hands holding a client's hands gently, soft natural window light creating beautiful shadows, wooden table surface, white fabric, emotional connection between healer and person being healed, photorealistic, warm golden tones",
  },

  // ── セラピスト顔写真（プロフィール用） ──
  {
    filename: "profile-tanaka-misaki.jpg",
    prompt:
      "A professional headshot portrait of a warm Japanese woman in her early 30s, gentle confident smile, wearing a teal-green medical-style uniform top, short bob haircut, clean white background with soft bokeh, natural studio lighting, approachable and trustworthy expression, photorealistic",
  },
  {
    filename: "profile-yamada-kenta.jpg",
    prompt:
      "A professional headshot portrait of a calm and reliable Japanese man in his late 30s, friendly professional smile, wearing a light gray polo shirt, clean white background with soft bokeh, natural studio lighting, confident and trustworthy expression, photorealistic",
  },
  {
    filename: "profile-matsumoto-sakura.jpg",
    prompt:
      "A professional headshot portrait of a warm and serene Japanese woman in her late 20s, soft gentle smile, wearing a white linen blouse, long black hair, clean white background with soft bokeh, natural studio lighting, calm and nurturing expression, photorealistic",
  },
  {
    filename: "profile-nakamura-yuki.jpg",
    prompt:
      "A professional headshot portrait of a cheerful Japanese woman in her mid 30s, bright warm smile, wearing a pastel pink uniform top, clean white background with soft bokeh, natural studio lighting, energetic and friendly expression, photorealistic",
  },
  {
    filename: "profile-sato-hiroshi.jpg",
    prompt:
      "A professional headshot portrait of a reliable and calm Japanese man in his early 40s, warm professional smile, wearing a dark navy polo shirt, clean white background with soft bokeh, natural studio lighting, experienced and trustworthy expression, photorealistic",
  },
];

async function generateImage(prompt, filename, index, total) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${API_KEY}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
  };

  console.log(`\n[${index + 1}/${total}] 生成中: ${filename}`);
  console.log(`  → ${prompt.substring(0, 70)}...`);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API エラー ${res.status}: ${err.substring(0, 200)}`);
  }

  const data = await res.json();
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find((p) => p.inlineData?.mimeType?.startsWith("image/"));

  if (!imagePart) {
    throw new Error("画像データなし: " + JSON.stringify(data).substring(0, 200));
  }

  const ext = imagePart.inlineData.mimeType.split("/")[1] || "png";
  const actualFilename = filename.replace(/\.[^.]+$/, `.${ext}`);
  const outputPath = path.join(OUTPUT_DIR, actualFilename);
  fs.writeFileSync(outputPath, Buffer.from(imagePart.inlineData.data, "base64"));
  console.log(`  ✅ 保存: public/images/generated/${actualFilename}`);
  return actualFilename;
}

async function main() {
  console.log("🎨 コレカラサポート 画像生成スクリプト開始");
  console.log(`📁 出力先: ${OUTPUT_DIR}`);
  console.log(`🔑 APIキー: ${API_KEY.substring(0, 12)}...`);
  console.log(`📸 生成予定: ${prompts.length}枚（サイト用10枚＋プロフィール5枚）\n`);

  const results = [];
  const errors = [];

  for (let i = 0; i < prompts.length; i++) {
    const { filename, prompt } = prompts[i];
    try {
      const saved = await generateImage(prompt, filename, i, prompts.length);
      results.push(saved);
      if (i < prompts.length - 1) await new Promise((r) => setTimeout(r, 1500));
    } catch (err) {
      console.error(`  ❌ エラー: ${err.message}`);
      errors.push({ filename, error: err.message });
    }
  }

  console.log("\n=============================");
  console.log(`✅ 成功: ${results.length}/${prompts.length} 枚`);
  if (errors.length > 0) {
    console.log(`❌ 失敗: ${errors.length} 枚`);
    errors.forEach((e) => console.log(`  - ${e.filename}: ${e.error}`));
  }
  console.log("\n生成された画像一覧:");
  results.forEach((r) => console.log(`  /images/generated/${r}`));
}

main().catch((err) => {
  console.error("致命的エラー:", err);
  process.exit(1);
});
