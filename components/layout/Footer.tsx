import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-therapy-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* ブランド */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-therapy-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-lg font-bold">コレカラサポート</span>
            </div>
            <p className="text-sm text-therapy-200 leading-relaxed">
              鹿児島で、自分に合うセラピストに出会える。<br />
              あなたの「これから」を、心と体から支えます。
            </p>
          </div>

          {/* リンク */}
          <div>
            <h3 className="font-bold text-sm mb-4 text-therapy-300 tracking-wider">サービス</h3>
            <ul className="space-y-2 text-sm text-therapy-100">
              {[
                { href: "/therapists", label: "セラピストを探す" },
                { href: "/how-it-works", label: "ご利用の流れ" },
                { href: "/pricing", label: "料金" },
                { href: "/register", label: "利用者登録（無料）" },
                { href: "/therapist/register", label: "セラピスト登録" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 会社情報 */}
          <div>
            <h3 className="font-bold text-sm mb-4 text-therapy-300 tracking-wider">運営</h3>
            <ul className="space-y-2 text-sm text-therapy-100">
              {[
                { href: "/about", label: "運営者情報" },
                { href: "/terms", label: "利用規約" },
                { href: "/privacy", label: "プライバシーポリシー" },
                { href: "/contact", label: "お問い合わせ" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-sm text-therapy-300">
              <p>合同会社だいふく</p>
              <p>鹿児島県鹿児島市</p>
              <p className="mt-1">
                <a href="tel:090-7988-3122" className="hover:text-white transition-colors">
                  090-7988-3122
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-therapy-700 mt-10 pt-6 text-center text-xs text-therapy-400">
          © 2026 コレカラサポート / 合同会社だいふく. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
