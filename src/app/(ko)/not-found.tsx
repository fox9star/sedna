import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-bold text-[#0068B7] dark:text-sky-400">
        404
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        요청하신 주소가 변경되었거나 삭제되었습니다. 아래 버튼을 눌러 홈 또는
        주요 솔루션 목록으로 이동해 주세요.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-xl bg-[#0068B7] px-5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
        >
          홈으로 이동
        </Link>
        <Link
          href="/solutions"
          className="inline-flex h-10 items-center rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
        >
          솔루션 보기
        </Link>
      </div>
    </div>
  );
}
