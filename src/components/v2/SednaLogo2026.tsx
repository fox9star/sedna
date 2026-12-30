interface SednaLogo2026Props {
  /** Compact icon-only mark for hero/decorations */
  iconOnly?: boolean;
  /** Size preset for the interlocking hexagon emblem */
  size?: "sm" | "md" | "lg" | "hero";
  /** Show the motto above the wordmark */
  showMotto?: boolean;
  className?: string;
}

const ARM_PATH =
  "M 67.55 102.97 L 37.89 84.44 L 0 102.97 L 60.55 0.41 L 181.23 0 L 175.47 42.01 L 145.81 56.43 L 93.50 56.43 Z";

/**
 * 2026 신규 ㈜세드나(SeDNA) 로고 마크 — `logo_sedna2026(2).pptx` 정밀 벡터 재현
 * - Red (#E61919): Data
 * - Navy (#1F4E79): Network (Office accent5 @ 50% lum)
 * - Olive Green (#548235): AI (Office accent6 @ 75% lum)
 *
 * 참고: 원본 PPTX에서는 `Se`(적색) + `DNA`(백색)로 배치되어 있었으나,
 * 밝은 배경 가독성을 위해 라이트 모드에서는 `DNA`를 딥 네이비로, 다크 모드에서는 백색으로 렌더링합니다.
 */
export function SednaLogo2026({
  iconOnly = false,
  size = "md",
  showMotto = true,
  className = "",
}: SednaLogo2026Props) {
  const iconDims = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    hero: "h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80",
  }[size];

  const mark = (
    <svg
      viewBox="-12 -13 265 234"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${iconDims}`}
      aria-hidden="true"
    >
      {/* Top-Left Arm: Red (0°) */}
      <g>
        <path
          d={ARM_PATH}
          fill="#E61919"
          stroke="currentColor"
          strokeWidth="5.7"
          strokeLinejoin="miter"
          className="text-white dark:text-[#070D19]"
        />
      </g>
      {/* Right Arm: Deep Navy (120°) */}
      <g transform="translate(90.62 51.74) rotate(120 90.62 51.49)">
        <path
          d={ARM_PATH}
          fill="#1F4E79"
          stroke="currentColor"
          strokeWidth="5.7"
          strokeLinejoin="miter"
          className="text-white dark:text-[#070D19]"
        />
      </g>
      {/* Bottom-Left Arm: Olive Green (240°) */}
      <g transform="translate(-0.07 104.01) rotate(240 90.62 51.49)">
        <path
          d={ARM_PATH}
          fill="#548235"
          stroke="currentColor"
          strokeWidth="5.7"
          strokeLinejoin="miter"
          className="text-white dark:text-[#070D19]"
        />
      </g>
      {size === "hero" ? (
        <text
          x="120.3"
          y="103.6"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="30"
          fontWeight="800"
          letterSpacing="-0.5"
        >
          <tspan fill="#E61919" className="dark:fill-[#FF453A]">Se</tspan>
          <tspan className="fill-[#1F4E79] dark:fill-white">DNA</tspan>
        </text>
      ) : null}
    </svg>
  );

  if (iconOnly) {
    return <span className={`inline-flex ${className}`}>{mark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <span className="flex flex-col leading-none">
        {showMotto ? (
          <span className="text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase dark:text-slate-400">
            Serve the Data, Network and AI
          </span>
        ) : null}
        <span className="mt-0.5 text-[22px] font-extrabold tracking-tight">
          <span className="text-[#E61919] dark:text-[#FF453A]">Se</span>
          <span className="text-[#1F4E79] dark:text-white">DNA</span>
          <span className="ml-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            ㈜세드나
          </span>
        </span>
      </span>
    </span>
  );
}
