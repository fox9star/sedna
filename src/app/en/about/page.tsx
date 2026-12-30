import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: "About",
  description:
    "Learn about SEDNA Co., Ltd. — our mission, philosophy, core values (Creation, Value, Openness), affiliated Living Safety Research Institute, and organization.",
});

export default function EnglishAboutPage() {
  return <AboutView locale="en" />;
}
