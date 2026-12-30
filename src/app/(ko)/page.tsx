import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/",
  title: "주식회사 세드나 (SEDNA) — Serve the Data, Network and AI",
  description:
    "대전 대덕특구 기반 IoT·무선통신·AI 전문 기업 주식회사 세드나. 스마트 해양안전, 산업현장 안전 모니터링, 스마트 팩토리, 보안·블록체인, 빅데이터, 머신러닝 및 통신프로토콜 시험환경을 제공합니다.",
});

export default function HomePage() {
  return <HomeView locale="ko" />;
}
