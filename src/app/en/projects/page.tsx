import type { Metadata } from "next";
import { ProjectsView } from "@/components/views/ProjectsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/projects",
  title: "History & R&D Projects",
  description:
    "SEDNA's company timeline and public R&D projects delivered with MSIT, GIST, K-Water, and Daejeon Innopolis since 2018.",
});

export default function EnglishProjectsPage() {
  return <ProjectsView locale="en" />;
}
