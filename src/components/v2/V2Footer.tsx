import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SednaLogo2026 } from "./SednaLogo2026";

export function V2Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <SednaLogo2026 size="md" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Think Unknown, and Unveil — AIoT 플랫폼 기반 재난예측 및 환경·에너지
              스마트 안전관리 혁신기업
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                <span>{COMPANY.contact.address.ko}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                <span>
                  <a href={`tel:${COMPANY.contact.phoneIntl}`} className="hover:underline">
                    {COMPANY.contact.phone}
                  </a>
                  {" / "}
                  <a href={`tel:${COMPANY.contact.mobileIntl}`} className="hover:underline">
                    {COMPANY.contact.mobile}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#1F4E79] dark:text-sky-400" aria-hidden="true" />
                <a href={`mailto:${COMPANY.contact.email}`} className="hover:underline">
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              기존 페이지 이동
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/" className="hover:text-[#1F4E79] dark:hover:text-sky-300">
                  적용 전 홈 (index.html)
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#1F4E79] dark:hover:text-sky-300">
                  9대 솔루션 상세
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1F4E79] dark:hover:text-sky-300">
                  온라인 문의
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#1F4E79] dark:hover:text-sky-300">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              버전 안내
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              본 페이지(<code className="font-mono">index2.html</code>)는{" "}
              <code className="font-mono">logo_sedna2026(2).pptx</code>,{" "}
              <code className="font-mono">기업소개 자료 231010세드나.pdf</code>,{" "}
              <code className="font-mono">기업소개(세드나)2023-5.ppt</code> 자료를
              반영해 구성했으며, 구 주소·개인 메일·내부 매출 추정치·미확정 항목은
              제외했습니다. 일부 대표 이미지는 기술·사업 분야 이해를 돕기 위한
              시각화 예시입니다.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            {COMPANY.legalName.ko} · 대표이사: {COMPANY.ceo.name.ko} · 사업자등록번호:{" "}
            {COMPANY.businessRegNo}
          </p>
          <p>© {year} {COMPANY.legalName.ko}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
