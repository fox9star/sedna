import type { Metadata } from "next";
import { SolutionsView } from "@/components/views/SolutionsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/solutions",
  title: "주요업무 · 9대 솔루션",
  description:
    "스마트 해양안전, 산업현장 안전 모니터링, 스마트 팩토리·팜·시티, 보안 솔루션, 블록체인, 빅데이터, 머신러닝·AI, IoT 네트워크 플랫폼, 통신프로토콜 시험환경.",
});

export default function SolutionsPage() {
  return <SolutionsView locale="ko" />;
}
