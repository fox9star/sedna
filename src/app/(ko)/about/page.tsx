import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/about",
  title: "회사소개",
  description:
    "세상의 안전과 자유로운 삶을 돕는 기업 주식회사 세드나. 기업 비전, 사훈(창조·가치·공유), 기업 개요, 기업부설 생활안전연구소 및 조직 구성을 소개합니다.",
});

export default function AboutPage() {
  return <AboutView locale="ko" />;
}
