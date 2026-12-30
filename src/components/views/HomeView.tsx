import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Cpu,
  FlaskConical,
  Radio,
} from "lucide-react";
import Link from "next/link";
import { COMPANY, KEY_STATS, TIMELINE_EVENTS } from "@/data/company";
import { SOLUTIONS, getLocalizedSolutionPath } from "@/data/solutions";
import { getUi, localePath } from "@/data/ui";
import type { Locale } from "@/data/types";
import { HeroConstellation } from "@/components/HeroConstellation";
import { SolutionIcon } from "@/components/SolutionIcon";

interface HomeViewProps {
  locale: Locale;
}

const TRIAD_ICON = {
  data: Cpu,
  network: Radio,
  ai: Brain,
} as const;

export function HomeView({ locale }: HomeViewProps) {
  const ui = getUi(locale);
  const featuredRnd = TIMELINE_EVENTS.filter((e) => e.category === "rnd");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white py-16 sm:py-24 dark:border-slate-800/80 dark:from-[#070D19] dark:via-[#0B1222] dark:to-[#070D19]">
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0068B7]/25 bg-[#0068B7]/8 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#0068B7] dark:border-sky-400/30 dark:bg-sky-500/12 dark:text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626] dark:bg-rose-400" />
              {ui.home.eyebrow}
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-[1.2] tracking-tight whitespace-pre-line text-slate-950 sm:text-5xl dark:text-white">
              {ui.home.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {ui.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={localePath(locale, "/solutions")}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#0068B7] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005596] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068B7] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                {ui.home.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              >
                {ui.home.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroConstellation locale={locale} />
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section
        aria-label={locale === "ko" ? "핵심 지표" : "Key figures"}
        className="border-b border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-slate-950"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_STATS.map((stat) => (
            <div key={stat.value} className="text-center lg:text-left">
              <p className="font-mono text-2xl font-extrabold tracking-tight text-[#0068B7] sm:text-3xl dark:text-sky-400">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {stat.label[locale]}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {stat.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars: Data / Network / AI */}
      <section className="py-20 dark:bg-[#070D19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
              {ui.home.triadLabel}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              {ui.home.triadTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {ui.home.triadSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMPANY.triad.map((pillar) => {
              const Icon = TRIAD_ICON[pillar.key];
              const accent =
                pillar.key === "network"
                  ? "bg-rose-500/10 text-[#DC2626] dark:bg-rose-500/15 dark:text-rose-400"
                  : pillar.key === "data"
                    ? "bg-[#0068B7]/10 text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300"
                    : "bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300";
              return (
                <article
                  key={pillar.key}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {pillar.subtitle[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description[locale]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 Solutions Grid */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
                {ui.home.solutionsLabel}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {ui.home.solutionsTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {ui.home.solutionsSubtitle}
              </p>
            </div>
            <Link
              href={localePath(locale, "/solutions")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0068B7] hover:underline dark:text-sky-400"
            >
              {ui.home.viewAllSolutions}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((item) => (
              <Link
                key={item.slug}
                href={getLocalizedSolutionPath(locale, item.slug)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0068B7]/40 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0068B7]/10 text-[#0068B7] transition group-hover:bg-[#0068B7] group-hover:text-white dark:bg-sky-500/15 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950">
                      <SolutionIcon name={item.icon} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                      {item.order}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-950 group-hover:text-[#0068B7] dark:text-white dark:group-hover:text-sky-300">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.tagline[locale]}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0068B7] dark:text-sky-400">
                  {ui.home.viewDetail}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured R&D Projects */}
      <section className="py-20 dark:bg-[#070D19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
                {ui.home.projectsLabel}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {ui.home.projectsTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {ui.home.projectsSubtitle}
              </p>
            </div>
            <Link
              href={localePath(locale, "/projects")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0068B7] hover:underline dark:text-sky-400"
            >
              {ui.home.viewAllProjects}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredRnd.map((proj) => (
              <article
                key={proj.title.en}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0068B7]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300">
                      <FlaskConical className="h-3 w-3" aria-hidden="true" />
                      R&D
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {proj.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-snug text-slate-950 dark:text-white">
                    {proj.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {proj.description[locale]}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {proj.organization?.[locale]}
                  </span>
                  <span className="font-semibold text-[#0068B7] dark:text-sky-400">
                    {proj.budget?.[locale]}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="border-t border-slate-200/80 bg-slate-950 py-16 text-white dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-400">
              {ui.home.aboutLabel}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {ui.home.aboutTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              “{ui.home.aboutQuote}”
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {COMPANY.coreValues.map((v) => (
                <span
                  key={v.key}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1 text-xs font-semibold text-slate-200"
                >
                  {v.title[locale]} ({v.hanja})
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={localePath(locale, "/about")}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-5 text-sm font-semibold text-white transition hover:border-sky-400/60"
            >
              {ui.home.aboutCta}
            </Link>
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              {ui.home.ctaButton}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
