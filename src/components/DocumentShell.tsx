import { Inter, Noto_Sans_KR } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildOrganizationJsonLd } from "@/lib/seo";
import type { Locale } from "@/data/types";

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

/** Pre-hydration inline script to apply persisted or system color scheme without flicker */
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('sedna-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

interface DocumentShellProps {
  locale: Locale;
  children: ReactNode;
}

export function DocumentShell({ locale, children }: DocumentShellProps) {
  const orgJsonLd = buildOrganizationJsonLd(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansKr.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased dark:bg-[#070D19] dark:text-slate-100">
        <SiteHeader locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
