"use client";

import { Building2, FlaskConical, Handshake, Milestone } from "lucide-react";
import { useState } from "react";
import { TIMELINE_EVENTS } from "@/data/company";
import { getUi } from "@/data/ui";
import type { Locale, TimelineEvent } from "@/data/types";

interface ProjectsTimelineProps {
  locale: Locale;
}

const BADGE_MAP: Record<
  TimelineEvent["category"],
  {
    color: string;
    label: { ko: string; en: string };
    icon: typeof FlaskConical;
  }
> = {
  rnd: {
    color:
      "border-[#0068B7]/30 bg-[#0068B7]/10 text-[#0068B7] dark:border-sky-400/35 dark:bg-sky-500/15 dark:text-sky-300",
    label: { ko: "수행과제 R&D", en: "R&D Project" },
    icon: FlaskConical,
  },
  company: {
    color:
      "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    label: { ko: "기업·조직", en: "Company" },
    icon: Building2,
  },
  partnership: {
    color:
      "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300",
    label: { ko: "협력·선정", en: "Partnership" },
    icon: Handshake,
  },
  milestone: {
    color:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-300",
    label: { ko: "주요 이정표", en: "Milestone" },
    icon: Milestone,
  },
};

export function ProjectsTimeline({ locale }: ProjectsTimelineProps) {
  const ui = getUi(locale);
  const [filter, setFilter] = useState<"all" | TimelineEvent["category"]>("all");

  const tabs: { id: "all" | TimelineEvent["category"]; label: string }[] = [
    { id: "all", label: ui.projects.filterAll },
    { id: "rnd", label: ui.projects.filterRnd },
    { id: "partnership", label: ui.projects.filterPartnership },
    { id: "company", label: ui.projects.filterCompany },
  ];

  const items =
    filter === "all"
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.category === filter);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-[#0068B7] text-white dark:bg-sky-500 dark:text-slate-950"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <ol className="relative space-y-6 border-l-2 border-slate-200 pl-6 sm:pl-8 dark:border-slate-800">
        {items.map((event) => {
          const badge = BADGE_MAP[event.category];
          const Icon = badge.icon;
          return (
            <li
              key={`${event.date}-${event.title.en}`}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <span
                className="absolute top-7 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0068B7] bg-white sm:-left-[41px] dark:border-sky-400 dark:bg-slate-950"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <time className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                  {event.date}
                </time>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.color}`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  {badge.label[locale]}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                {event.title[locale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {event.description[locale]}
              </p>

              {(event.organization || event.period || event.budget) ? (
                <dl className="mt-4 grid gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-3 dark:border-slate-800">
                  {event.organization ? (
                    <div>
                      <dt className="font-semibold text-slate-500 dark:text-slate-400">
                        {ui.projects.orgLabel}
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                        {event.organization[locale]}
                      </dd>
                    </div>
                  ) : null}
                  {event.period ? (
                    <div>
                      <dt className="font-semibold text-slate-500 dark:text-slate-400">
                        {ui.projects.periodLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                        {event.period}
                      </dd>
                    </div>
                  ) : null}
                  {event.budget ? (
                    <div>
                      <dt className="font-semibold text-slate-500 dark:text-slate-400">
                        {ui.projects.budgetLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0068B7] dark:text-sky-300">
                        {event.budget[locale]}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
