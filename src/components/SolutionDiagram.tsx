import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureNode, Locale, SolutionItem } from "@/data/types";

interface SolutionDiagramProps {
  solution: SolutionItem;
  locale: Locale;
}

const TONE_CLASSES: Record<NonNullable<ArchitectureNode["tone"]>, string> = {
  blue: "border-[#0068B7]/30 bg-[#0068B7]/8 text-[#063A69] dark:border-sky-400/35 dark:bg-sky-500/12 dark:text-sky-100",
  cyan: "border-cyan-600/30 bg-cyan-500/10 text-cyan-950 dark:border-cyan-400/35 dark:bg-cyan-500/12 dark:text-cyan-100",
  emerald:
    "border-emerald-600/30 bg-emerald-500/10 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-500/12 dark:text-emerald-100",
  red: "border-rose-600/30 bg-rose-500/10 text-rose-950 dark:border-rose-400/35 dark:bg-rose-500/12 dark:text-rose-100",
  slate:
    "border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100",
};

export function SolutionDiagram({ solution, locale }: SolutionDiagramProps) {
  const { flow, caption, sideNote } = solution.architecture;

  return (
    <figure
      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900/60"
      aria-label={caption[locale]}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0068B7] dark:text-sky-400">
          Architecture Flow
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {flow.length} {locale === "ko" ? "단계 구성" : "Stages"}
        </span>
      </div>

      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {flow.map((layer, idx) => (
          <div key={layer.title.en} className="flex flex-1 flex-col lg:flex-row lg:items-center">
            <div className="flex-1 rounded-xl border border-slate-200/90 bg-white/90 p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-950/70">
              <div className="mb-2.5 flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white dark:bg-sky-500 dark:text-slate-950">
                  {idx + 1}
                </span>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {layer.title[locale]}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {layer.nodes.map((node) => {
                  const tone = node.tone ?? "slate";
                  return (
                    <div
                      key={node.label.en}
                      className={`rounded-lg border px-3 py-2.5 ${TONE_CLASSES[tone]}`}
                    >
                      <p className="text-sm font-semibold leading-snug">
                        {node.label[locale]}
                      </p>
                      {node.sublabel ? (
                        <p className="mt-0.5 text-xs opacity-80">
                          {node.sublabel[locale]}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {idx < flow.length - 1 ? (
              <div
                className="flex shrink-0 items-center justify-center py-1 text-slate-400 lg:px-2 lg:py-0 dark:text-slate-500"
                aria-hidden="true"
              >
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <figcaption className="mt-4 flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-medium">{caption[locale]}</span>
        {sideNote ? (
          <span className="text-slate-500 dark:text-slate-400">
            {sideNote[locale]}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
