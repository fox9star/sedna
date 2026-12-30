import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailView } from "@/components/views/SolutionDetailView";
import { SOLUTIONS, getSolutionBySlug } from "@/data/solutions";
import { SITE_URL } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SOLUTIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};

  return buildPageMetadata({
    locale: "en",
    path: `/solutions/${solution.slug}`,
    title: solution.title.en,
    description: solution.summary.en,
  });
}

export default async function EnglishSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title.en,
    description: solution.description.en,
    provider: {
      "@type": "Organization",
      name: "SEDNA Co., Ltd.",
      url: SITE_URL,
    },
    url: `${SITE_URL}/en/solutions/${solution.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <SolutionDetailView solution={solution} locale="en" />
    </>
  );
}
