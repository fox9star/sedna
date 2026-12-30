import { Brain, Cpu, Radio } from "lucide-react";
import type { Locale } from "@/data/types";

interface HeroConstellationProps {
  locale: Locale;
}

/**
 * 히어로 우측 Data · Network · AI 연결 비주얼
 * 기존 JPG 배너(소개자료-1)를 고해상도 벡터·UI 카드로 현대화했습니다.
 */
export function HeroConstellation({ locale }: HeroConstellationProps) {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px] rounded-3xl border border-slate-200/90 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/40"
      aria-label={
        locale === "ko"
          ? "데이터, 네트워크, AI 통합 연결 다이어그램"
          : "Integrated Data, Network, and AI triad visual"
      }
    >
      <div className="mb-5 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0068B7] dark:text-sky-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          SEDNA Core Engine
        </span>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          EST. 2018.01.23
        </span>
      </div>

      {/* Subtle triad SVG connections inside wrapper */}
      <div className="relative h-[240px] w-full sm:h-[260px]">
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Orbit rings */}
          <circle
            cx="180"
            cy="115"
            r="88"
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          {/* Connections */}
          <path
            d="M180 42L90 166M180 42L270 166M90 166H270"
            className="stroke-[#0068B7]/35 dark:stroke-sky-400/40"
            strokeWidth="2"
          />
          <circle
            cx="180"
            cy="115"
            r="26"
            className="fill-[#0068B7]/10 stroke-[#0068B7]/40 dark:fill-sky-500/15 dark:stroke-sky-400/45"
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="112"
            textAnchor="middle"
            className="fill-slate-900 text-[10px] font-bold tracking-wider dark:fill-slate-100"
          >
            SEDNA
          </text>
          <text
            x="180"
            y="125"
            textAnchor="middle"
            className="fill-[#0068B7] text-[8px] font-semibold dark:fill-sky-300"
          >
            PLATFORM
          </text>
        </svg>

        {/* Top Node: Network */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-white px-4 py-2.5 shadow-md shadow-rose-900/5 dark:border-rose-500/30 dark:bg-slate-950">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/10 text-[#DC2626] dark:text-rose-400">
              <Radio className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Network
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                LoRa · RF · 5G
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-left Node: Data */}
        <div className="absolute bottom-2 left-0">
          <div className="flex items-center gap-2 rounded-2xl border border-sky-200 bg-white px-3.5 py-2.5 shadow-md shadow-sky-900/5 dark:border-sky-500/30 dark:bg-slate-950">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0068B7]/10 text-[#0068B7] dark:text-sky-400">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Data
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Sensor & Edge
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-right Node: AI */}
        <div className="absolute right-0 bottom-2">
          <div className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-white px-3.5 py-2.5 shadow-md shadow-indigo-900/5 dark:border-indigo-500/30 dark:bg-slate-950">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
              <Brain className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                AI
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                DL · ML Analytics
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-4 text-center dark:border-slate-800">
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">447MHz</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {locale === "ko" ? "소방 무선" : "Fire RF"}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">100km</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {locale === "ko" ? "LPWA 시험" : "LPWA Test"}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">OneM2M</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {locale === "ko" ? "IoT 표준" : "Standard"}
          </p>
        </div>
      </div>
    </div>
  );
}
