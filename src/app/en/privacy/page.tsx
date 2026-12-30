import type { Metadata } from "next";
import { PrivacyView } from "@/components/views/PrivacyView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/privacy",
  title: "Privacy Policy",
  description: "Privacy policy covering inquiry form data collection and protection at SEDNA Co., Ltd.",
});

export default function EnglishPrivacyPage() {
  return <PrivacyView locale="en" />;
}
