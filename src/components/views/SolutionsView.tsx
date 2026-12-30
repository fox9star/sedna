import { getUi } from "@/data/ui";
import type { Locale } from "@/data/types";
import { SolutionsFilterGrid } from "@/components/SolutionsFilterGrid";

interface SolutionsViewProps {
  locale: Locale;
}

export function SolutionsView({ locale }: SolutionsViewProps) {
  const ui = getUi(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
          {ui.solutions.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {ui.solutions.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {ui.solutions.subheadline}
        </p>
      </header>

      <SolutionsFilterGrid locale={locale} />
    </div>
  );
}
