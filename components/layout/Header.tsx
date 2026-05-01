"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/therapists", label: "セラピストを探す" },
    { href: "/how-it-works", label: "ご利用の流れ" },
    { href: "/pricing", label: "料金" },
    { href: "/therapist/register", label: "セラピスト登録" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-therapy-600 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-therapy-700 leading-tight">
              コレカラ<br className="hidden" />サポート
            </span>
          </Link>

          {/* PCナビ */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-therapy-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* 右：ボタン群 */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden md:block text-sm font-medium text-gray-600 hover:text-therapy-600 px-3 py-2 transition-colors"
            >
              ログイン
            </Link>
            <Link
              href="/register"
              className="bg-therapy-600 hover:bg-therapy-700 text-white text-sm font-bold px-4 py-2 rounded-full transition-colors"
            >
              無料登録
            </Link>
            {/* ハンバーガー */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="メニュー"
            >
              {open ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* モバイルメニュー */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg border-t border-gray-100 z-50">
            <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-4 text-base font-medium text-gray-700 hover:text-therapy-600 hover:bg-therapy-50 rounded-xl transition-colors"
                >
                  <span className="w-1.5 h-1.5 bg-therapy-400 rounded-full" />
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-4 text-base font-medium text-gray-700 hover:text-therapy-600 hover:bg-therapy-50 rounded-xl transition-colors"
              >
                <span className="w-1.5 h-1.5 bg-therapy-400 rounded-full" />
                ログイン
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
