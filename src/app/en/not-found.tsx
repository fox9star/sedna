import Link from "next/link";

export default function EnglishNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-bold text-[#0068B7] dark:text-sky-400">
        404
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        The page you requested may have moved or no longer exists.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/en"
          className="inline-flex h-10 items-center rounded-xl bg-[#0068B7] px-5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
        >
          Back to Home
        </Link>
        <Link
          href="/en/solutions"
          className="inline-flex h-10 items-center rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
        >
          View Solutions
        </Link>
      </div>
    </div>
  );
}
