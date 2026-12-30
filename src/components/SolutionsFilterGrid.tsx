"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  SOLUTIONS,
  SOLUTION_CATEGORIES,
  getLocalizedSolutionPath,
} from "@/data/solutions";
import { getUi } from "@/data/ui";
import type { Locale, SolutionCategory } from "@/data/types";
import { SolutionIcon } from "./SolutionIcon";

interface SolutionsFilterGridProps {
  locale: Locale;
}

export function SolutionsFilterGrid({ locale }: SolutionsFilterGridProps) {
  const ui = getUi(locale);
  const [selected, setSelected] = useState<"all" | SolutionCategory>("all");

  const filtered =
    selected === "all"
      ? SOLUTIONS
      : SOLUTIONS.filter((item) => item.category === selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label={ui.solutions.filterLabel}
        className="mb-8 flex flex-wrap gap-2"
      >
        {SOLUTION_CATEGORIES.map((cat) => {
          const active = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068B7] ${
                active
                  ? "bg-[#0068B7] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              }`}
            >
              {cat.label[locale]}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          {ui.solutions.empty}
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={getLocalizedSolutionPath(locale, item.slug)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#0068B7]/40 hover:shadow-lg hover:shadow-slate-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068B7] dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/45 dark:hover:shadow-black/30"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0068B7]/10 text-[#0068B7] transition group-hover:bg-[#0068B7] group-hover:text-white dark:bg-sky-500/15 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-slate-950">
                    <SolutionIcon name={item.icon} />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {item.order}
                  </span>
                </div>
                <h2 className="mt-5 text-lg font-bold tracking-tight text-slate-950 group-hover:text-[#0068B7] dark:text-white dark:group-hover:text-sky-300">
                  {item.title[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.summary[locale]}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.protocolsOrStack.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-[#0068B7] dark:text-sky-400">
                <span>{ui.home.viewDetail}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
