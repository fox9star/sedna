import type { Metadata } from "next";
import { PrivacyView } from "@/components/views/PrivacyView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/privacy",
  title: "개인정보처리방침",
  description: "주식회사 세드나 홈페이지 온라인 문의 개인정보 수집·이용 및 보호 정책 안내.",
});

export default function PrivacyPage() {
  return <PrivacyView locale="ko" />;
}
