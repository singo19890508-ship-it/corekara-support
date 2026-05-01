import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "コレカラサポート | 鹿児島のセラピスト検索・予約",
  description: "鹿児島のあなたに合うセラピストを探せる。鍼灸師・整体師・エステティシャン・アロマセラピストなど多彩なセラピストがプロフィールから探せます。",
  keywords: "鹿児島,セラピスト,鍼灸,整体,エステ,アロマ,マッサージ,カイロプラクティック",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className={`${notoSansJP.className} min-h-full flex flex-col bg-cream-50`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
