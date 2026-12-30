import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "ko",
  path: "/contact",
  title: "연락처 · 문의하기",
  description:
    "대전광역시 유성구 테크노9로 35 무선통신융합지원센터 209호 주식회사 세드나. 전화 042-825-2855, 이메일 jahn@sedna-lab.com 및 온라인 문의.",
});

export default function ContactPage() {
  return <ContactView locale="ko" />;
}
