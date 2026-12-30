import React from "react";

interface SednaLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * ㈜세드나(SEDNA) 브랜드 벡터 로고
 * 기존 로고의 블루(Se)·레드(dna)·육각형(Data/Network/AI) 정체성을 현대적인 고해상도 SVG로 재구성했습니다.
 */
export function SednaLogo({ compact = false, className = "" }: SednaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top Hexagon: Network (Sedna Red accent) */}
        <path
          d="M20 3.5L27 7.5V15.5L20 19.5L13 15.5V7.5L20 3.5Z"
          className="fill-[#E11D48] dark:fill-[#F43F5E]"
        />
        {/* Bottom-left Hexagon: Data (Sedna Blue) */}
        <path
          d="M12.5 17L19.5 21V29L12.5 33L5.5 29V21L12.5 17Z"
          className="fill-[#0068B7] dark:fill-[#38BDF8]"
        />
        {/* Bottom-right Hexagon: AI (Deep Navy / Bright Blue) */}
        <path
          d="M27.5 17L34.5 21V29L27.5 33L20.5 29V21L27.5 17Z"
          className="fill-[#0B4F8C] dark:fill-[#60A5FA]"
        />
        {/* Crisp interconnection nodes */}
        <circle cx="20" cy="11.5" r="2" fill="#FFFFFF" />
        <circle cx="12.5" cy="25" r="2" fill="#FFFFFF" />
        <circle cx="27.5" cy="25" r="2" fill="#FFFFFF" />
        <path
          d="M20 13.5L14 23.5M20 13.5L26 23.5M14.5 25H25.5"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        {!compact && (
          <span className="mb-0.5 text-[10px] font-semibold tracking-[0.06em] text-slate-500 dark:text-slate-400">
            Data · Network · AI
          </span>
        )}
        <span className="text-[22px] font-extrabold tracking-tight">
          <span className="text-[#0068B7] dark:text-[#38BDF8]">Se</span>
          <span className="text-[#DC2626] dark:text-[#FB7185]">dna</span>
        </span>
      </span>
    </span>
  );
}
