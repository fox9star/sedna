"use client";

import { Globe, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getUi, localePath } from "@/data/ui";
import type { Locale } from "@/data/types";
import { SednaLogo } from "./SednaLogo";
import { ThemeToggle } from "./ThemeToggle";

interface SiteHeaderProps {
  locale: Locale;
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function swapLocalePath(pathname: string, target: Locale): string {
  const normalized = normalizePath(pathname);
  const withoutEn =
    normalized === "/en"
      ? "/"
      : normalized.startsWith("/en/")
        ? normalized.slice(3)
        : normalized;
  if (target === "en") {
    return withoutEn === "/" ? "/en" : `/en${withoutEn}`;
  }
  return withoutEn;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const ui = getUi(locale);
  const rawPathname = usePathname() || (locale === "en" ? "/en" : "/");
  const pathname = normalizePath(rawPathname);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: localePath(locale, "/"), label: ui.nav.home, exact: true },
    { href: localePath(locale, "/about"), label: ui.nav.about, exact: false },
    {
      href: localePath(locale, "/solutions"),
      label: ui.nav.solutions,
      exact: false,
    },
    {
      href: localePath(locale, "/projects"),
      label: ui.nav.projects,
      exact: false,
    },
    { href: localePath(locale, "/contact"), label: ui.nav.contact, exact: false },
  ];

  const otherLocale: Locale = locale === "ko" ? "en" : "ko";
  const otherHref = swapLocalePath(pathname, otherLocale);

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/88 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/88">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0068B7] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {ui.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, "/")}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0068B7]"
          aria-label={locale === "ko" ? "주식회사 세드나 홈" : "SEDNA Home"}
          onClick={() => setMenuOpen(false)}
        >
          <SednaLogo />
        </Link>

        <nav
          aria-label={locale === "ko" ? "주요 메뉴" : "Primary navigation"}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[#0068B7]/10 text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={otherHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            aria-label={
              otherLocale === "en" ? "Switch to English" : "한국어로 전환"
            }
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{otherLocale === "en" ? "EN" : "KR"}</span>
          </Link>

          <ThemeToggle label={ui.nav.toggleTheme} />

          <Link
            href={localePath(locale, "/contact")}
            className="hidden h-9 items-center rounded-lg bg-[#0068B7] px-4 text-sm font-semibold text-white transition hover:bg-[#005596] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068B7] lg:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {ui.nav.inquiryCta}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? ui.nav.menuClose : ui.nav.menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label={locale === "ko" ? "모바일 메뉴" : "Mobile navigation"}
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#0068B7]/10 text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={localePath(locale, "/contact")}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-[#0068B7] px-4 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              {ui.nav.inquiryCta}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
