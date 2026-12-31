import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  FileBadge2,
  FlaskConical,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import daejeonRdCenterImg from "@/assets/images/daejeon-rd-center.webp";
import heroAiotImg from "@/assets/images/hero-aiot-platform.webp";
import lpwaTowerImg from "@/assets/images/lpwa-wireless-tower.webp";
import sensorRdLabImg from "@/assets/images/sensor-rd-lab.webp";
import smartEnergyWaterImg from "@/assets/images/smart-energy-water.webp";
import smartFactoryImg from "@/assets/images/smart-factory-safety.webp";
import { COMPANY } from "@/data/company";
import {
  V2_BRAND,
  V2_CEO,
  V2_HISTORY,
  V2_IP,
  V2_ORG_DIVISIONS,
  V2_OVERVIEW,
  V2_PARTNERS,
  V2_PROJECTS,
  V2_ROADMAP,
  V2_STRATEGIC_TRACKS,
  V2_TECH_CAPABILITIES,
} from "@/data/companyV2";
import { SednaLogo2026 } from "./SednaLogo2026";

const DASHBOARD_STATUS_SAMPLE = [
  { label: "전체", count: "97", cls: "bg-[#1F4E79] text-white" },
  { label: "정상", count: "95", cls: "bg-sky-500 text-white" },
  { label: "관심", count: "01", cls: "bg-amber-200 text-amber-950" },
  { label: "주의", count: "00", cls: "bg-orange-400 text-white" },
  { label: "경고", count: "00", cls: "bg-[#E61919] text-white" },
  { label: "위급", count: "00", cls: "bg-rose-900 text-white" },
  { label: "점검", count: "01", cls: "bg-[#548235] text-white" },
] as const;

export function Index2View() {
  return (
    <div id="top" className="overflow-x-clip">
      {/* 1. HERO — 2026 Logo & Brochure Positioning */}
      <section className="relative border-b border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-sky-50/40 dark:border-slate-800/80 dark:from-[#070D19] dark:via-[#0B1528] dark:to-[#0A1D2B]">
        <Image
          src={heroAiotImg}
          alt="연결된 스마트 시티와 산업 시설의 AIoT 안전 네트워크 시각화"
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-[0.26] dark:opacity-[0.42]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/45 dark:from-[#070D19]/92 dark:via-[#070D19]/76 dark:to-[#070D19]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/30 dark:from-[#070D19] dark:via-transparent dark:to-[#070D19]/35"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#1F4E79]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#1F4E79] shadow-xs backdrop-blur-sm dark:border-sky-400/30 dark:bg-slate-900/70 dark:text-sky-300">
                <Sparkles className="h-3.5 w-3.5 text-[#E61919] dark:text-[#FF453A]" aria-hidden="true" />
                <span>2026 신규 로고 · 공식 기업소개서 반영 버전</span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span className="font-mono">{V2_BRAND.slogan}</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.14] dark:text-white">
                {V2_BRAND.vision}
              </h1>
              <p className="mt-4 text-lg font-semibold text-[#1F4E79] dark:text-sky-300">
                {V2_BRAND.visionSub}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {V2_BRAND.mission} — {V2_BRAND.motto}. 2018년 대전에서 출발해
                복합 센서, 447MHz/920MHz LPWA 무선통신, oneM2M 클라우드 빅데이터,
                디지털 트윈과 멀티모달 AI로 재난·산업·생활·환경의 안전을 구현합니다.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#solutions"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1F4E79] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173a5c] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  AIoT 플랫폼 보기
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#ceo"
                  className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:border-[#1F4E79]/40 hover:text-[#1F4E79] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  대표이사 이력·공적
                </a>
                <Link
                  href="/"
                  className="inline-flex h-11 items-center rounded-xl border border-dashed border-slate-300 px-4 text-xs font-semibold text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  적용 전 페이지 비교 (index.html)
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-5">
              <div className="relative flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/30">
                <SednaLogo2026 iconOnly size="hero" />
                <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E61919]/10 px-3 py-1 text-[#E61919] dark:text-[#FF453A]">
                    <span className="h-2 w-2 rounded-full bg-[#E61919]" />
                    Data
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E79]/10 px-3 py-1 text-[#1F4E79] dark:text-sky-300">
                    <span className="h-2 w-2 rounded-full bg-[#1F4E79]" />
                    Network
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#548235]/10 px-3 py-1 text-[#548235] dark:text-lime-300">
                    <span className="h-2 w-2 rounded-full bg-[#548235]" />
                    AI
                  </span>
                </div>
                <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
                  2026 신규 육각형 엠블럼 (<code className="font-mono">logo_sedna2026(2).pptx</code> 벡터 재현)
                </p>
              </div>
            </div>
          </div>

          {/* Key Highlights Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {V2_BRAND.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <p className="text-2xl font-extrabold tracking-tight text-[#1F4E79] sm:text-3xl dark:text-sky-300">
                  {h.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {h.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {h.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Data / Network / AI triad */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {V2_BRAND.triad.map((item) => (
              <div
                key={item.key}
                className={`rounded-2xl border p-5 ${item.bgClass}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <h2 className={`text-lg font-extrabold ${item.colorClass}`}>
                    {item.label}
                  </h2>
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {item.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & PHILOSOPHY */}
      <section id="overview" className="scroll-mt-20 border-b border-slate-200/80 py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="01 · Company Overview"
            title="기업개요 및 경영철학"
            subtitle="공식 브로슈어(2023.10)에 담긴 설립 목적, 경영방침·핵심가치·핵심역량 및 사유·창조·자유 선순환 철학입니다."
          />

          <figure className="relative mt-8 overflow-hidden rounded-3xl border border-slate-200/80 shadow-sm dark:border-slate-800">
            <div className="relative aspect-[21/9] w-full">
              <Image
                src={daejeonRdCenterImg}
                alt="대전 대덕특구 스타일의 현대적인 ICT 연구개발 센터 전경 예시"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent"
              />
            </div>
            <figcaption className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-2 p-5 text-white sm:p-6">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                  Daejeon Innopolis · ICT R&amp;D
                </p>
                <p className="mt-0.5 text-sm font-bold sm:text-base">
                  2018년 대전 대덕특구 기반 출범 · 기업부설 생활안전연구소 운영
                </p>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium backdrop-blur-sm">
                대표 이미지 예시
              </span>
            </figcaption>
          </figure>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Company profile table */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/70">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950 dark:text-white">
                <Building2 className="h-5 w-5 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                기업 현황
              </h3>
              <dl className="mt-4 divide-y divide-slate-100 text-sm dark:divide-slate-800">
                {[
                  { k: "기업명", v: `${COMPANY.legalName.ko} (${COMPANY.legalName.en})` },
                  { k: "사업분야", v: V2_OVERVIEW.businessFields },
                  { k: "대표이사", v: V2_CEO.title.replace("대표이사 (CEO) · ", `${V2_CEO.name} (`) + ")" },
                  { k: "설립일", v: COMPANY.foundedDisplay.ko },
                  { k: "사업자등록번호", v: COMPANY.businessRegNo },
                  { k: "본사(부설연구소)", v: COMPANY.contact.address.ko },
                  { k: "홈페이지 · 메일", v: `www.sedna-lab.com · ${COMPANY.contact.email}` },
                ].map((row) => (
                  <div key={row.k} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-semibold text-slate-500 dark:text-slate-400">{row.k}</dt>
                    <dd className="text-slate-900 sm:col-span-2 dark:text-slate-100">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                ※ 주소·이메일은 구 브로슈어(자운동/개인 메일) 대신 현행 공식 홈페이지 기준 최신 정보를 유지했습니다.
              </p>
            </div>

            {/* Mission & Purpose */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">설립 목적</h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {V2_OVERVIEW.purposes.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#548235] dark:text-lime-400" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">경영 명제</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {V2_OVERVIEW.maxims.map((m) => (
                    <li key={m} className="border-l-2 border-[#1F4E79] pl-3 dark:border-sky-400">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 3 Pillars */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {V2_OVERVIEW.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div
                  className="mb-3 h-1 w-10 rounded-full"
                  style={{ backgroundColor: pillar.accent }}
                />
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {pillar.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Philosophy table & cycle */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                    <tr>
                      <th className="px-5 py-3">가치</th>
                      <th className="px-5 py-3">실천 원리</th>
                      <th className="px-5 py-3">핵심 정신</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {V2_OVERVIEW.philosophyTable.map((row) => (
                      <tr key={row.key}>
                        <td className="whitespace-nowrap px-5 py-3.5 font-bold text-[#1F4E79] dark:text-sky-300">
                          {row.key}
                        </td>
                        <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                          {row.desc}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-slate-900 dark:text-white">
                          {row.essence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Value Creation Loop
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {V2_OVERVIEW.cycle.map((c, idx) => (
                  <div key={c.step} className="flex items-center gap-2">
                    <div
                      className="flex h-16 w-16 flex-col items-center justify-center rounded-full text-center text-white shadow-sm"
                      style={{ backgroundColor: c.color }}
                    >
                      <span className="text-[10px] font-bold leading-tight">{c.step}</span>
                      <span className="mt-0.5 text-[11px] opacity-90">{c.ko}</span>
                    </div>
                    {idx < V2_OVERVIEW.cycle.length - 1 ? (
                      <span className="text-slate-400" aria-hidden="true">→</span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CEO PROFILE & AWARDS */}
      <section id="ceo" className="scroll-mt-20 border-b border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="02 · Leadership & Honors"
            title="대표이사 학력·이력 및 주요 공적"
            subtitle={V2_CEO.summary}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Awards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {V2_CEO.awards.map((award) => (
                <div
                  key={award.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        {award.tier}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {award.date}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-slate-950 dark:text-white">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1F4E79] dark:text-sky-300">
                      {award.project}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    {award.role}
                  </p>
                </div>
              ))}
            </div>

            {/* Career table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="border-b border-slate-100 px-6 py-4 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {V2_CEO.name} — {V2_CEO.title}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {V2_CEO.career.map((row) => (
                      <tr key={`${row.org}-${row.period}`}>
                        <td className="whitespace-nowrap px-6 py-2.5 font-semibold text-[#1F4E79] dark:text-sky-300">
                          {row.org}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {row.period}
                        </td>
                        <td className="px-6 py-2.5 text-slate-700 dark:text-slate-300">
                          {row.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HISTORY & CERTIFICATIONS */}
      <section id="history" className="scroll-mt-20 border-b border-slate-200/80 py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="03 · History & Certifications"
            title="연혁 및 주요 인증 현황"
            subtitle="전문연구사업자, 창업기업·중소기업 확인서, 직접생산확인증명서, 기업부설연구소 인정서 등 2018–2022 주요 이력입니다."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {V2_HISTORY.map((item) => (
              <div
                key={`${item.date}-${item.title}`}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="shrink-0">
                  <span className="inline-block rounded-lg bg-[#1F4E79]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#1F4E79] dark:bg-sky-500/15 dark:text-sky-300">
                    {item.date}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {item.issuer}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.detail}
                  </p>
                  {"note" in item && item.note ? (
                    <p className="mt-1.5 text-[11px] text-amber-700 dark:text-amber-300">
                      ※ {item.note}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ORGANIZATION */}
      <section id="organization" className="scroll-mt-20 border-b border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="04 · Organization & Expertise"
            title="조직도 및 구성원 전문 역량"
            subtitle="ETRI·K-Water 수십 년 연구경력 핵심 인력 중심의 산·학·연 융합 조직입니다 (2023.10 브로슈어 기준)."
          />

          <div className="mt-10 flex flex-col items-center">
            <div className="rounded-2xl bg-[#1F4E79] px-8 py-4 text-center text-white shadow-md">
              <p className="text-xs font-medium opacity-80">CEO</p>
              <p className="text-lg font-extrabold">대표이사 · {V2_CEO.name}</p>
            </div>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
            <div className="rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                운영위원회 · 경영자문(이사회)
              </p>
            </div>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {V2_ORG_DIVISIONS.map((div) => (
              <div
                key={div.name}
                className={`flex flex-col rounded-2xl border p-5 shadow-xs ${
                  div.planned
                    ? "border-dashed border-slate-300 bg-white/60 dark:border-slate-700 dark:bg-slate-900/40"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {div.name}
                  </h3>
                </div>
                <span className="mt-1 text-xs font-semibold text-[#1F4E79] dark:text-sky-300">
                  {div.tag}
                </span>
                <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {div.tasks.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
                {div.members.length > 0 ? (
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {div.members.map((m) => (
                      <div key={m.code} className="text-[11px] leading-snug">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          <span className="mr-1 font-mono text-[#548235] dark:text-lime-400">
                            {m.code}
                          </span>
                          {m.role}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">{m.skill}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 border-t border-dashed border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    추진·확대 예정 사업부
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. R&D PROJECTS, IP & EQUIPMENT */}
      <section id="projects" className="scroll-mt-20 border-b border-slate-200/80 py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="05 · R&D Projects & Intellectual Property"
            title="주요 수행과제 6선 · 특허 · 저작권 · 보유장비"
            subtitle="기존 홈페이지의 3건에서 2023.10 브로슈어 기준 6건으로 확장하고, 특허·소프트웨어 저작권·실 화재 실험실 현황을 추가했습니다."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {V2_PROJECTS.map((p) => (
              <div
                key={p.no}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#1F4E79]/40 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[#E61919] dark:text-[#FF453A]">
                      PROJECT {p.no}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {p.period}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#1F4E79] dark:text-sky-300">
                    {p.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug text-slate-950 dark:text-white">
                    {p.title}
                  </h3>
                </div>
                <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">규모:</strong> {p.budget}
                  </p>
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">수행:</strong> {p.agency}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            * GIST LPWA 과제는 2023.10 브로슈어(80km · 5,200만 원)와 기존 홈페이지(100km · 4,730만 원) 간 표기 차이가 있어 추후 최종 계약 기준 확인이 필요합니다.
          </p>

          {/* R&D Lab & Wireless Testbed Visual Showcase */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm dark:border-slate-800">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={sensorRdLabImg}
                  alt="복합 화재·가스 감지 센서 모듈과 PCB 회로를 연구하는 R&D 실험실 예시"
                  fill
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="absolute right-0 bottom-0 left-0 p-4 text-white sm:p-5">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-rose-300 uppercase">
                  Sensor &amp; Fire Safety R&amp;D
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  복합 센서 디바이스 · 화재안전 연구개발 (실 화재 실험실 보유)
                </p>
              </figcaption>
            </figure>

            <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm dark:border-slate-800">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={lpwaTowerImg}
                  alt="산 정상에서 넓은 계곡과 도시를 내려다보는 장거리 무선통신 LPWA 중계탑 예시"
                  fill
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="absolute right-0 bottom-0 left-0 p-4 text-white sm:p-5">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                  Long-Range Wireless LPWA
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  면허대역 고출력 LPWA 장거리 무선통신 시험망 (80–100km)
                </p>
              </figcaption>
            </figure>
          </div>

          {/* IP Grid */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-950 dark:text-white">
                <FileBadge2 className="h-5 w-5 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                특허 출원 (3건) · 보유 특허 (2건)
              </h3>
              <ul className="mt-4 divide-y divide-slate-100 text-sm dark:divide-slate-800">
                {V2_IP.patentsPending.map((pt) => (
                  <li key={pt.number} className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center">
                    <div>
                      <span className="mr-2 rounded bg-[#E61919]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#E61919] dark:text-[#FF453A]">
                        출원
                      </span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">{pt.title}</span>
                      <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">({pt.date})</span>
                    </div>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{pt.number}</span>
                  </li>
                ))}
                {V2_IP.patentsOwned.map((pt) => (
                  <li key={pt.number} className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center">
                    <div>
                      <span className="mr-2 rounded bg-[#548235]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#548235] dark:text-lime-300">
                        보유
                      </span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">{pt.title}</span>
                      <span className="block text-[11px] text-slate-500 sm:ml-2 sm:inline dark:text-slate-400">
                        {pt.source}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">{pt.number}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-950 dark:text-white">
                  <ShieldCheck className="h-5 w-5 text-[#548235] dark:text-lime-400" aria-hidden="true" />
                  소프트웨어 저작권 등록 (2건)
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {V2_IP.copyrights.map((c) => (
                    <li key={c.number} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950">
                      <span className="font-medium text-slate-900 dark:text-slate-100">{c.title}</span>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{c.number}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-950 dark:text-white">
                  <FlaskConical className="h-5 w-5 text-[#E61919] dark:text-[#FF453A]" aria-hidden="true" />
                  보유 시험 장비 · 시설
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {V2_IP.equipment.map((eq) => (
                    <li key={eq} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Strategic Partners */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-2">
              <Handshake className="h-5 w-5 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                전략적 협력기관 및 파트너
              </h3>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-bold text-[#1F4E79] dark:text-sky-300">
                  원천(통신·전자·소재) 기술 협력
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                  ETRI · KAIST
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  디지털 트윈 기술이전(ETRI, 2023), 인공지능/딥러닝 기술이전(KAIST, 2023),
                  VR/AR 시각화 및 IoT 소재·부품·장비 원천 기술 연계
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-bold text-[#548235] dark:text-lime-300">
                  산업(환경·에너지) 기술 협력
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                  K-Water · 한국전력공사
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  K-Water 협력 스타트업 2기(2018), 전력 자원관리 특허이전(한전, 2022),
                  수자원 고도정수처리 오존산화처리기 상생협력제품(2022)
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {V2_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. BUSINESS MODEL & AIOT PLATFORM */}
      <section id="solutions" className="scroll-mt-20 border-b border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="06 · Business Model & Platform"
            title="AIoT 기반 재난·산업·생활안전 디지털 트윈 플랫폼"
            subtitle="2대 핵심기술과 3대 전략사업(총 5대 전략사업), 실시간 모니터링 아키텍처 및 보유기술 역량입니다."
          />

          {/* Strategic tracks */}
          <div className="mt-10 space-y-6">
            {V2_STRATEGIC_TRACKS.map((group) => (
              <div key={group.group}>
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-sm"
                    style={{ backgroundColor: group.color }}
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {group.group}
                  </h3>
                </div>
                <div className={`grid gap-4 ${group.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                  {group.items.map((it) => (
                    <div
                      key={it.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <h4 className="text-sm font-bold text-slate-950 dark:text-white">
                        {it.title}
                      </h4>
                      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {it.bullets.map((b) => (
                          <li key={b}>· {b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Domain Application Visuals */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm dark:border-slate-800">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={smartFactoryImg}
                  alt="무선 IoT 안전 센서가 설치된 현대적 스마트 팩토리 내부 예시"
                  fill
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="absolute right-0 bottom-0 left-0 p-4 text-white sm:p-5">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                  Smart Factory &amp; Industrial Safety
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  스마트 팩토리 · 산업현장 재난 위험 징후 안전 모니터링
                </p>
              </figcaption>
            </figure>

            <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm dark:border-slate-800">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={smartEnergyWaterImg}
                  alt="태양광 발전 단지와 수자원 정수처리 시설 및 스마트 전력망 전경 예시"
                  fill
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
              </div>
              <figcaption className="absolute right-0 bottom-0 left-0 p-4 text-white sm:p-5">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-lime-300 uppercase">
                  Smart Energy Grid &amp; Water
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  스마트 에너지 그리드 · ESS 및 수자원 고도정수처리 연계
                </p>
              </figcaption>
            </figure>
          </div>

          {/* 3-Tier Architecture + Sample Dashboard */}
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1F4E79] uppercase dark:text-sky-300">
                  System Architecture
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
                  재난·생활안전사고 위험 실시간 모니터링 구조
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-1.5" aria-label="모니터링 대시보드 상태 예시">
                {DASHBOARD_STATUS_SAMPLE.map((st) => (
                  <div
                    key={st.label}
                    className={`flex flex-col items-center rounded-lg px-2.5 py-1 text-center ${st.cls}`}
                  >
                    <span className="text-[10px] font-medium opacity-90">{st.label}</span>
                    <span className="font-mono text-sm font-extrabold leading-none">{st.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-1 text-right text-[10px] text-slate-400">
              ※ 상단 수치는 브로슈어(p.7) 대시보드 화면 구성 예시입니다.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {[
                {
                  step: "01",
                  icon: Cpu,
                  title: "복합 센서 디바이스",
                  accent: "border-[#E61919]/40 bg-[#E61919]/5",
                  items: ["열·연기·CO·가스·전력 센서", "재실·활동·낙상·응급호출 감지", "MCU 모듈 · 447MHz(GFSK) 통신"],
                },
                {
                  step: "02",
                  icon: Network,
                  title: "무선 중계기 (IoT Network)",
                  accent: "border-[#1F4E79]/40 bg-[#1F4E79]/5",
                  items: ["447MHz / 920MHz LPWA 무선", "WiFi / BLE / Ethernet 연동", "oneM2M 표준 인터페이스"],
                },
                {
                  step: "03",
                  icon: Layers,
                  title: "수신기 (Cloud Platform)",
                  accent: "border-[#548235]/40 bg-[#548235]/5",
                  items: ["MQTT Broker (Pub/Sub)", "실시간 DB 저장 · 빅데이터", "인공지능 위험 예측 알고리즘"],
                },
                {
                  step: "04",
                  icon: ShieldCheck,
                  title: "모니터링 · 사회관계망",
                  accent: "border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950",
                  items: ["대시보드 · 스마트폰 앱 알림", "가족·보호사·요양원 연동", "119 연계 응급 상황 대응"],
                },
              ].map((tier) => {
                const Icon = tier.icon;
                return (
                  <div key={tier.step} className={`rounded-2xl border p-4 ${tier.accent}`}>
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-slate-800 dark:text-slate-200" aria-hidden="true" />
                      <span className="font-mono text-xs font-bold text-slate-500">{tier.step}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-bold text-slate-950 dark:text-white">
                      {tier.title}
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {tier.items.map((it) => (
                        <li key={it}>· {it}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Existing vs SEDNA Comparison */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs font-bold text-slate-500">기존 제품 한계</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  단순 감지·사후 경보 중심 · 일방향 통보 · 연기감지 5%(1종)/10%(2종)/15%(3종) ·
                  오경보 시 현장 확인 전까지 원인 파악 불가
                </p>
              </div>
              <div className="rounded-xl border border-[#1F4E79]/30 bg-[#1F4E79]/5 p-4 dark:border-sky-500/30 dark:bg-sky-950/40">
                <p className="text-xs font-bold text-[#1F4E79] dark:text-sky-300">
                  ㈜세드나 제안 제품 (AIoT)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  실시간 재난·사고 위험 사전 예측 · 사회관계망 기반 상호교환 알림 ·
                  연기감지 1~20% 세밀화(특성별 위험도 예측) · 실시간 상황 변화 대응
                </p>
              </div>
            </div>
          </div>

          {/* 4 Tech Capabilities */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {V2_TECH_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="mb-3 h-1 w-8 rounded-full" style={{ backgroundColor: cap.accent }} />
                <h4 className="text-sm font-bold text-slate-950 dark:text-white">
                  {cap.title}
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {cap.points.map((pt) => (
                    <li key={pt}>· {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ROADMAP & GO-TO-MARKET */}
      <section id="roadmap" className="scroll-mt-20 border-b border-slate-200/80 py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="07 · Roadmap & Growth Strategy"
            title="기술·제품 로드맵 및 단계별 사업화 전략"
            subtitle="안전 플랫폼과 빅데이터·디지털 트윈·멀티모달 AI의 듀얼 트랙 로드맵 및 B2G → B2B → B2C 확산 전략입니다."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {V2_ROADMAP.map((stage, idx) => (
              <div
                key={stage.period}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1F4E79]/10 px-2.5 py-0.5 font-mono text-xs font-bold text-[#1F4E79] dark:bg-sky-500/15 dark:text-sky-300">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  {stage.period}
                </span>
                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-[10px] font-bold tracking-wide text-[#548235] uppercase dark:text-lime-400">
                      Platform Track
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-950 dark:text-white">
                      {stage.platform}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                    <p className="text-[10px] font-bold tracking-wide text-[#E61919] uppercase dark:text-[#FF453A]">
                      Big Data · DT · AI Track
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {stage.dataAi}
                    </p>
                  </div>
                </div>
                <span className="absolute right-4 bottom-3 font-mono text-3xl font-black text-slate-100 dark:text-slate-800">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                phase: "STAGE 1 · B2G",
                title: "재난·안전 분야 혁신 서비스 실증",
                desc: "화재 등 재난안전 분야 공공 실증, 제품 인증 및 우수신기술 등록을 통한 기술 신뢰성 입증",
                color: "#E61919",
              },
              {
                phase: "STAGE 2 · B2B",
                title: "산업안전 · 수요기업 상생 협업",
                desc: "스마트 공장 산업안전 솔루션 공급, 기존 장치 생산 기업과의 AI·IoT 융합 공동개발 및 해외 시장 진출",
                color: "#1F4E79",
              },
              {
                phase: "STAGE 3 · B2C",
                title: "에너지 · 생활안전 · 스마트팜 확장",
                desc: "신재생 에너지 EMS, 스마트 워터그리드 안전관리 및 데이터 기반 스마트팜 영역으로 브랜드 다변화",
                color: "#548235",
              },
            ].map((st) => (
              <div
                key={st.phase}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <p className="font-mono text-xs font-extrabold" style={{ color: st.color }}>
                  {st.phase}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-slate-950 dark:text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA */}
      <section id="contact" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0F2740] via-[#1F4E79] to-[#173A5C] p-8 text-white shadow-xl sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  Contact · Partnership
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  도입 · 공동 연구 · 기술 협업 문의
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200">
                  재난·산업·생활 안전 IoT 플랫폼 구축, AIoT 공동 R&D 및 수요기업 기술 융합
                  협업에 대해 언제든지 편하게 문의해 주세요.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-slate-100">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>{COMPANY.contact.address.ko}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>{COMPANY.contact.phone} / {COMPANY.contact.mobile}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <span>{COMPANY.contact.email}</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#1F4E79] transition hover:bg-slate-100"
                >
                  온라인 문의 페이지로 이동
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={COMPANY.contact.naverMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    네이버지도
                  </a>
                  <a
                    href={COMPANY.contact.kakaoMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    카카오맵
                  </a>
                  <a
                    href={COMPANY.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    구글지도
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs font-bold tracking-wider text-[#1F4E79] uppercase dark:text-sky-300">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
        {title}
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
        {subtitle}
      </p>
    </div>
  );
}
