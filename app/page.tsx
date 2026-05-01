import Image from "next/image";
import Link from "next/link";

const therapistTypes = [
  { icon: "🪡", label: "鍼灸師", slug: "acupuncture" },
  { icon: "👐", label: "マッサージ\n指圧師", slug: "massage" },
  { icon: "🦴", label: "整体師", slug: "seitai" },
  { icon: "⚡", label: "カイロ\nプラクター", slug: "chiro" },
  { icon: "✨", label: "エステ\nティシャン", slug: "esthetic" },
  { icon: "🌿", label: "アロマ\nセラピスト", slug: "aroma" },
  { icon: "💆", label: "リフレクソ\nロジスト", slug: "reflexology" },
  { icon: "🧘", label: "その他", slug: "other" },
];

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "プロフィールから相性で選ぶ",
    desc: "施術スタイル・得意な症状・人柄まで。写真と詳細プロフィールで、自分に合うセラピストを自分のペースで探せます。",
    img: "/images/generated/05-consultation.png",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "審査済みセラピストのみ",
    desc: "登録希望者は当社の審査を通過した方のみ掲載。安心してセラピストを探せる環境を整えています。",
    img: "/images/generated/06-treatment-room.png",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "鹿児島特化・地域密着",
    desc: "鹿児島県内のセラピストに特化。地元を知り尽くしたセラピストが、あなたの近くにいます。",
    img: "/images/generated/09-kagoshima-wellness.png",
  },
];

const steps = [
  { num: "01", title: "無料登録", desc: "メールアドレスだけで簡単登録。費用は一切かかりません。" },
  { num: "02", title: "セラピストを探す", desc: "ジャンル・エリア・得意症状・スタイルで絞り込み。プロフィールをじっくり比較。" },
  { num: "03", title: "直接連絡・予約", desc: "気に入ったセラピストに直接メッセージ。日程を相談して予約確定。" },
  { num: "04", title: "施術を受ける", desc: "当日、セラピストのもとへ。ご自身のペースで通い続けられます。" },
];

const sampleTherapists = [
  {
    id: "1",
    name: "田中 美咲",
    type: "鍼灸師",
    area: "鹿児島市",
    specialties: ["自律神経", "冷え性", "美容鍼"],
    style: "やさしい系・会話あり",
    price: 5000,
    rating: 4.9,
    reviews: 47,
    img: "/images/generated/profile-tanaka-misaki.png",
  },
  {
    id: "2",
    name: "山田 健太",
    type: "整体師",
    area: "鹿児島市",
    specialties: ["腰痛", "肩こり", "スポーツ"],
    style: "しっかり系・静かに集中",
    price: 5000,
    rating: 4.8,
    reviews: 32,
    img: "/images/generated/profile-yamada-kenta.png",
  },
  {
    id: "3",
    name: "松本 さくら",
    type: "アロマセラピスト",
    area: "霧島市",
    specialties: ["ストレス", "不眠", "リラクゼーション"],
    style: "やさしい系・会話あり",
    price: 5000,
    rating: 5.0,
    reviews: 28,
    img: "/images/generated/profile-matsumoto-sakura.png",
  },
];

const sceneImages = [
  { src: "/images/generated/02-aroma-session.png", alt: "アロマテラピーセッション" },
  { src: "/images/generated/03-seitai-session.png", alt: "整体セッション" },
  { src: "/images/generated/04-esthetic-session.png", alt: "エステティックセッション" },
  { src: "/images/generated/07-reflexology.png", alt: "リフレクソロジー" },
  { src: "/images/generated/08-relaxed-client.png", alt: "施術後のお客様" },
  { src: "/images/generated/10-hands-healing.png", alt: "癒しのひととき" },
];

export default function HomePage() {
  return (
    <>
      {/* ヒーロー */}
      <section className="bg-gradient-to-br from-therapy-700 via-therapy-600 to-therapy-500 text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-warm-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* テキスト */}
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 bg-warm-400 rounded-full animate-pulse" />
                鹿児島限定 セラピストマッチング
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                自分に合う<br />
                <span className="text-warm-300">セラピスト</span>に<br />
                出会える場所。
              </h1>
              <p className="text-lg text-therapy-100 mb-8 leading-relaxed">
                鹿児島の鍼灸師・整体師・エステティシャンなど。<br />
                プロフィールをじっくり見て、相性で選べます。
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/therapists"
                  className="bg-warm-400 hover:bg-warm-500 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors shadow-lg text-center"
                >
                  セラピストを探す
                </Link>
                <Link
                  href="/register"
                  className="bg-white/15 hover:bg-white/25 border border-white/40 text-white font-bold px-8 py-4 rounded-full text-lg transition-colors text-center backdrop-blur-sm"
                >
                  無料で登録する
                </Link>
              </div>
            </div>
            {/* ヒーロー画像 */}
            <div className="lg:flex-1 w-full max-w-md lg:max-w-none shrink-0">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <Image
                  src="/images/generated/01-hero-therapy.png"
                  alt="セラピストと患者の施術シーン"
                  fill
                  className="object-cover"
                  priority
                />
                {/* グラスモーフィズムバッジ */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                  <p className="text-xs text-gray-500 font-medium">鹿児島のセラピスト</p>
                  <p className="text-lg font-black text-therapy-700">審査済み登録制</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ジャンル */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">ジャンルから探す</h2>
          <p className="text-center text-gray-500 mb-10">探しているセラピストのジャンルを選んでください</p>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {therapistTypes.map((type) => (
              <Link
                key={type.slug}
                href={`/therapists?type=${type.slug}`}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100 hover:border-therapy-300 hover:bg-therapy-50 transition-all group"
              >
                <span className="text-3xl">{type.icon}</span>
                <span className="text-xs font-medium text-gray-700 group-hover:text-therapy-700 text-center whitespace-pre-line leading-tight">{type.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 施術の雰囲気 */}
      <section className="py-16 bg-cream-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">施術の雰囲気</h2>
          <p className="text-center text-gray-500 mb-10">安心できる空間で、あなたのペースでケアを受けられます</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {sceneImages.map((img, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${
                  i === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 選ばれる理由 */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">選ばれる理由</h2>
          <p className="text-center text-gray-500 mb-10">コレカラサポートが大切にしていること</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={f.img}
                    alt={f.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-therapy-900/50 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-therapy-100 text-therapy-600 rounded-xl flex items-center justify-center mb-3">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* セラピスト一覧プレビュー */}
      <section className="py-16 bg-cream-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">人気のセラピスト</h2>
              <p className="text-gray-500 mt-1">評価の高いセラピストをご紹介</p>
            </div>
            <Link href="/therapists" className="text-sm font-bold text-therapy-600 hover:text-therapy-700 flex items-center gap-1">
              すべて見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleTherapists.map((t) => (
              <Link key={t.id} href={`/therapists/${t.id}`} className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden">
                <div className="relative h-52 overflow-hidden bg-therapy-100">
                  <Image
                    src={t.img}
                    alt={t.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-xs font-bold text-therapy-600 bg-therapy-50 px-2 py-0.5 rounded-full">{t.type}</span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1">{t.name}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">📍 {t.area}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-warm-500">★ {t.rating}</div>
                      <p className="text-xs text-gray-400">{t.reviews}件</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3 mb-3">
                    {t.specialties.map((s) => (
                      <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{t.style}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500">60分</span>
                    <span className="font-bold text-therapy-700">¥{t.price.toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ご利用の流れ */}
      <section className="py-16 bg-therapy-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">ご利用の流れ</h2>
          <p className="text-center text-gray-500 mb-12">簡単4ステップでセラピストと繋がれます</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="w-14 h-14 bg-therapy-600 text-white rounded-2xl flex items-center justify-center text-xl font-black mb-4">
                  {step.num}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">料金</h2>
          <p className="text-center text-gray-500 mb-10">シンプルで分かりやすい料金体系</p>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 max-w-md mx-auto w-full bg-therapy-600 text-white rounded-3xl p-10 text-center shadow-xl">
              <p className="text-therapy-200 font-medium mb-2">基本料金（60分）</p>
              <div className="text-6xl font-black mb-1">¥5,000</div>
              <p className="text-therapy-200 text-sm mb-6">消費税込</p>
              <ul className="text-sm space-y-2 text-left mb-8">
                {[
                  "登録料・月額料金は一切なし",
                  "セラピストへの相談・連絡は無料",
                  "追加オプションはセラピストと直接相談",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-warm-300 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/therapists"
                className="block bg-warm-400 hover:bg-warm-500 text-white font-bold py-3 px-6 rounded-full transition-colors"
              >
                セラピストを探す
              </Link>
            </div>
            {/* 施術後イメージ */}
            <div className="flex-1 hidden md:block">
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-xl">
                <Image
                  src="/images/generated/08-relaxed-client.png"
                  alt="施術後のリラックスしたお客様"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* セラピスト向けCTA */}
      <section className="py-16 bg-gradient-to-r from-therapy-700 to-therapy-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/generated/06-treatment-room.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">セラピストとして登録しませんか？</h2>
          <p className="text-therapy-100 mb-8 max-w-xl mx-auto">
            鹿児島で活動するセラピストの方、コレカラサポートに掲載して新しいお客様と出会いましょう。登録費用は無料です。
          </p>
          <Link
            href="/therapist/register"
            className="inline-block bg-white text-therapy-700 font-bold px-8 py-4 rounded-full text-lg hover:bg-therapy-50 transition-colors shadow-lg"
          >
            セラピスト登録（無料）
          </Link>
        </div>
      </section>
    </>
  );
}
