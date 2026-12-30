import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import type { ReactNode } from "react";
import { V2Footer } from "@/components/v2/V2Footer";
import { V2Header } from "@/components/v2/V2Header";
import { SITE_URL } from "@/data/company";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kr",
  preload: false,
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('sedna-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "주식회사 세드나 (SeDNA) — 2026 기업소개 리뉴얼 (v2)",
  description:
    "2026 신규 로고와 공식 기업소개 브로슈어(2023.10)·발표자료를 반영한 주식회사 세드나 리뉴얼 페이지입니다.",
};

export default function V2RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansKr.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased dark:bg-[#070D19] dark:text-slate-100">
        <V2Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <V2Footer />
      </body>
    </html>
  );
}
