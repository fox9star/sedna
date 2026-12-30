import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocumentShell } from "@/components/DocumentShell";
import { SITE_URL } from "@/data/company";
import "../globals.css";

const googleVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const naverVerify = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "주식회사 세드나 (SEDNA) — Data · Network · AI",
    template: "%s | 주식회사 세드나 (SEDNA)",
  },
  description:
    "IoT·무선통신·AI 기반 스마트 해양안전, 산업현장 재난 예방, 스마트 팩토리, 보안·블록체인, 빅데이터·머신러닝 및 통신프로토콜 시험환경 전문 기업 주식회사 세드나입니다.",
  verification: {
    ...(googleVerify ? { google: googleVerify } : {}),
    ...(naverVerify
      ? { other: { "naver-site-verification": naverVerify } }
      : {}),
  },
};

export default function KoreanRootLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="ko">{children}</DocumentShell>;
}
