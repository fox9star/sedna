import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import {
  SOLUTIONS,
  getLocalizedSolutionPath,
} from "@/data/solutions";
import { getUi, localePath } from "@/data/ui";
import type { Locale, SolutionItem } from "@/data/types";
import { SolutionDiagram } from "@/components/SolutionDiagram";
import { SolutionIcon } from "@/components/SolutionIcon";

interface SolutionDetailViewProps {
  solution: SolutionItem;
  locale: Locale;
}

export function SolutionDetailView({
  solution,
  locale,
}: SolutionDetailViewProps) {
  const ui = getUi(locale);
  const d = ui.solutions.detail;
  const related = solution.relatedSlugs
    .map((slug) => SOLUTIONS.find((s) => s.slug === slug))
    .filter((s): s is SolutionItem => Boolean(s));

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href={localePath(locale, "/solutions")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-[#0068B7] dark:text-slate-400 dark:hover:text-sky-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {d.back}
      </Link>

      <header className="mt-6 max-w-4xl">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0068B7]/10 text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300">
            <SolutionIcon name={solution.icon} className="h-6 w-6" />
          </span>
          <span className="font-mono text-sm font-bold text-slate-400 dark:text-slate-500">
            SOLUTION {solution.order}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {solution.title[locale]}
        </h1>
        <p className="mt-3 text-lg font-medium text-[#0068B7] dark:text-sky-400">
          {solution.tagline[locale]}
        </p>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          {solution.description[locale]}
        </p>
      </header>

      {/* Architecture Diagram */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-slate-950 dark:text-white">
          {d.architecture}
        </h2>
        <SolutionDiagram solution={solution} locale={locale} />
      </section>

      {/* Highlights */}
      <section className="mt-14">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          {d.highlights}
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {solution.highlights.map((h) => (
            <div
              key={h.title.en}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0068B7] dark:text-sky-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {h.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {h.detail[locale]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Applications & Stack */}
      <section className="mt-14 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            {d.applications}
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {solution.applications.map((app) => (
              <li
                key={app.en}
                className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0068B7] dark:bg-sky-400" />
                {app[locale]}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            {d.stack}
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {solution.protocolsOrStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            {d.related}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={getLocalizedSolutionPath(locale, item.slug)}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0068B7]/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/45"
              >
                <p className="font-mono text-xs font-semibold text-slate-400">
                  {item.order}
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-950 group-hover:text-[#0068B7] dark:text-white dark:group-hover:text-sky-300">
                  {item.title[locale]}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.tagline[locale]}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Inquiry CTA */}
      <section className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl bg-slate-950 p-7 text-white sm:flex-row sm:items-center sm:p-10">
        <h2 className="text-xl font-bold sm:text-2xl">{d.ctaTitle}</h2>
        <Link
          href={localePath(locale, "/contact")}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-sky-500 px-6 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          {d.ctaButton}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </article>
  );
}
