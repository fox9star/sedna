import type { Metadata } from "next";
import { SolutionsView } from "@/components/views/SolutionsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/solutions",
  title: "Solutions",
  description:
    "Explore SEDNA's 9 core solutions across smart safety, smart factory/farm/city, security, blockchain, big data, machine learning/AI, IoT platforms, and protocol testbeds.",
});

export default function EnglishSolutionsPage() {
  return <SolutionsView locale="en" />;
}
