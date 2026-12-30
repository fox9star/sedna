import type { Metadata } from "next";
import { ProjectsView } from "@/components/views/ProjectsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/projects",
  title: "연혁 · R&D 수행과제",
  description:
    "2018년 설립 이후 주식회사 세드나의 주요 연혁, K-Water 협력 스타트업, 과학기술정보통신부·GIST·대전시 협력 R&D 수행 실적을 소개합니다.",
});

export default function ProjectsPage() {
  return <ProjectsView locale="ko" />;
}
