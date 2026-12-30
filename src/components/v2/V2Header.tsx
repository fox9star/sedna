"use client";

import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SednaLogo2026 } from "./SednaLogo2026";

const SECTIONS = [
  { href: "#overview", label: "기업개요" },
  { href: "#ceo", label: "대표이사" },
  { href: "#history", label: "연혁·인증" },
  { href: "#organization", label: "조직도" },
  { href: "#projects", label: "과제·특허" },
  { href: "#solutions", label: "플랫폼" },
  { href: "#roadmap", label: "로드맵" },
  { href: "#contact", label: "문의" },
];

export function V2Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070D19]/90">
      {/* Accent brand rule matching 2026 logo palette */}
      <div
        className="flex h-1 w-full"
        aria-hidden="true"
      >
        <span className="w-1/3 bg-[#E61919]" />
        <span className="w-1/3 bg-[#1F4E79]" />
        <span className="w-1/3 bg-[#548235]" />
      </div>

      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4E79]"
          aria-label="주식회사 세드나 v2 상단"
        >
          <SednaLogo2026 size="md" />
        </a>

        <nav
          aria-label="섹션 이동 메뉴"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {SECTIONS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#1F4E79] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#1F4E79]/40 hover:text-[#1F4E79] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">이전 버전</span>
            <span className="font-mono text-[11px] opacity-75">index.html</span>
          </Link>

          <ThemeToggle label="화면 테마 전환" />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 xl:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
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
          aria-label="모바일 섹션 메뉴"
          className="border-t border-slate-200 bg-white px-4 py-3 xl:hidden dark:border-slate-800 dark:bg-[#070D19]"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {SECTIONS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
