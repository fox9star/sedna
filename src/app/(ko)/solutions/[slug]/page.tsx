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
    locale: "ko",
    path: `/solutions/${solution.slug}`,
    title: solution.title.ko,
    description: solution.summary.ko,
  });
}

export default async function SolutionDetailPage({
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
    name: solution.title.ko,
    description: solution.description.ko,
    provider: {
      "@type": "Organization",
      name: "주식회사 세드나",
      url: SITE_URL,
    },
    url: `${SITE_URL}/solutions/${solution.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <SolutionDetailView solution={solution} locale="ko" />
    </>
  );
}
