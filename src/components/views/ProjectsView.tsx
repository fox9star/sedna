import { Info } from "lucide-react";
import { getUi } from "@/data/ui";
import type { Locale } from "@/data/types";
import { ProjectsTimeline } from "@/components/ProjectsTimeline";

interface ProjectsViewProps {
  locale: Locale;
}

export function ProjectsView({ locale }: ProjectsViewProps) {
  const ui = getUi(locale);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
          {ui.projects.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {ui.projects.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {ui.projects.subheadline}
        </p>
      </header>

      <ProjectsTimeline locale={locale} />

      <div className="mt-12 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0068B7] dark:text-sky-400" aria-hidden="true" />
        <p>{ui.projects.updateNote}</p>
      </div>
    </div>
  );
}
