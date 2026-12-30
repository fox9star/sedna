import { COMPANY } from "@/data/company";
import { getUi } from "@/data/ui";
import type { Locale } from "@/data/types";

interface PrivacyViewProps {
  locale: Locale;
}

export function PrivacyView({ locale }: PrivacyViewProps) {
  const ui = getUi(locale);

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
          {ui.privacy.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          {ui.privacy.headline}
        </h1>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {ui.privacy.updatedLabel}: {COMPANY.privacyLastUpdated}
        </p>
      </header>

      <div className="mt-8 space-y-8">
        {ui.privacy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
