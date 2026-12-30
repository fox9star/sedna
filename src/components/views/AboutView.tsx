import { Building2, Compass, Sparkles, Users } from "lucide-react";
import { COMPANY } from "@/data/company";
import { getUi } from "@/data/ui";
import type { Locale } from "@/data/types";

interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  const ui = getUi(locale);

  const overviewRows = [
    { label: ui.about.labels.company, value: COMPANY.legalName[locale] },
    { label: ui.about.labels.ceo, value: COMPANY.ceo.name[locale] },
    { label: ui.about.labels.founded, value: COMPANY.foundedDisplay[locale] },
    { label: ui.about.labels.employees, value: COMPANY.employees[locale] },
    { label: ui.about.labels.bizNo, value: COMPANY.businessRegNo },
    { label: ui.about.labels.rndCenter, value: COMPANY.researchCenter[locale] },
    { label: ui.about.labels.address, value: COMPANY.contact.address[locale] },
    {
      label: ui.about.labels.contact,
      value: `${COMPANY.contact.phone} / ${COMPANY.contact.email}`,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
          {ui.about.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {ui.about.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {ui.about.subheadline}
        </p>
      </header>

      {/* Philosophy */}
      <section className="mt-14 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0068B7] dark:text-sky-400">
          <Compass className="h-4 w-4" aria-hidden="true" />
          <h2>{ui.about.philosophyTitle}</h2>
        </div>
        <ul className="mt-5 space-y-3">
          {COMPANY.philosophy.map((line) => (
            <li
              key={line.en}
              className="border-l-4 border-[#0068B7] pl-4 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:border-sky-400 dark:text-slate-100"
            >
              {line[locale]}
            </li>
          ))}
        </ul>
      </section>

      {/* Core Values (사훈) */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Sparkles
            className="h-5 w-5 text-[#0068B7] dark:text-sky-400"
            aria-hidden="true"
          />
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ui.about.valuesTitle}
          </h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {COMPANY.coreValues.map((val, idx) => (
            <article
              key={val.key}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
            >
              <span className="font-mono text-xs font-bold text-slate-400">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
                {val.title[locale]}{" "}
                <span className="text-base font-medium text-slate-500 dark:text-slate-400">
                  ({val.hanja})
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {val.principle[locale]}
              </p>
              <p className="mt-4 inline-flex rounded-full bg-[#0068B7]/10 px-3 py-1 text-xs font-semibold text-[#0068B7] dark:bg-sky-500/15 dark:text-sky-300">
                {val.essence[locale]} ({val.essenceHanja})
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Company Overview & Leadership */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2">
            <Building2
              className="h-5 w-5 text-[#0068B7] dark:text-sky-400"
              aria-hidden="true"
            />
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              {ui.about.overviewTitle}
            </h2>
          </div>

          <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
            {overviewRows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {row.label}
                </dt>
                <dd className="text-sm font-medium text-slate-900 sm:col-span-2 dark:text-slate-100">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {ui.about.dataNotice}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-xl font-bold text-slate-950 dark:text-white">
              {ui.about.ceoNoteTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {ui.about.ceoNoteBody}
            </p>
            <div className="mt-6 border-t border-slate-100 pt-5 text-sm dark:border-slate-800">
              <p className="font-bold text-slate-900 dark:text-white">
                {COMPANY.ceo.name[locale]} · {COMPANY.ceo.title[locale]}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {locale === "ko" ? "공동창업" : "Co-founders"}:{" "}
                {COMPANY.ceo.founders[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organization Chart (accessible HTML/CSS replacing outdated JPG) */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <Users
            className="h-5 w-5 text-[#0068B7] dark:text-sky-400"
            aria-hidden="true"
          />
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ui.about.orgTitle}
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {ui.about.orgSubtitle}
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex flex-col items-center">
            <div className="w-full max-w-xs rounded-xl border-2 border-[#0068B7] bg-white px-6 py-4 text-center shadow-sm dark:border-sky-400 dark:bg-slate-950">
              <p className="text-base font-bold text-slate-950 dark:text-white">
                {COMPANY.orgChart.ceo[locale]}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#0068B7] dark:text-sky-300">
                {COMPANY.ceo.name[locale]}
              </p>
            </div>

            <div className="h-6 w-0.5 bg-slate-300 dark:bg-slate-700" aria-hidden="true" />

            <div className="flex w-full max-w-lg items-center justify-center gap-4">
              <div className="hidden h-0.5 flex-1 bg-slate-300 sm:block dark:bg-slate-700" aria-hidden="true" />
              <div className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-center text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                {COMPANY.orgChart.committee[locale]}
              </div>
              <div className="hidden h-0.5 flex-1 bg-slate-300 sm:block dark:bg-slate-700" aria-hidden="true" />
            </div>

            <div className="h-6 w-0.5 bg-slate-300 dark:bg-slate-700" aria-hidden="true" />

            <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY.orgChart.divisions.map((div) => (
                <div
                  key={div.name.en}
                  className={`rounded-xl px-5 py-4 text-center ${
                    div.planned
                      ? "border-2 border-dashed border-slate-300 bg-white/70 dark:border-slate-700 dark:bg-slate-950/50"
                      : "border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-950"
                  }`}
                >
                  <p className="text-sm font-bold text-slate-950 dark:text-white">
                    {div.name[locale]}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {div.tag[locale]}
                  </p>
                  {div.planned ? (
                    <span className="mt-2 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {ui.about.plannedBadge}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
