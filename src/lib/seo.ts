import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/data/company";
import type { Locale } from "@/data/types";

interface BuildMetadataInput {
  locale: Locale;
  path: string; // e.g. "/", "/about", "/solutions/security"
  title: string;
  description: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: BuildMetadataInput): Metadata {
  const cleanPath = path === "/" ? "" : path;
  const koUrl = `${SITE_URL}${cleanPath || "/"}`;
  const enUrl = `${SITE_URL}/en${cleanPath}`;
  const canonicalUrl = locale === "en" ? enUrl : koUrl;

  const siteName =
    locale === "ko" ? "주식회사 세드나 (SEDNA)" : "SEDNA Co., Ltd.";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ko: koUrl,
        en: enUrl,
        "x-default": koUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      alternateLocale: locale === "ko" ? ["en_US"] : ["ko_KR"],
      url: canonicalUrl,
      siteName,
      title,
      description,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "SEDNA — Serve the Data, Network and AI",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.legalName[locale],
    alternateName: ["SEDNA", "주식회사 세드나", "㈜세드나"],
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    slogan: COMPANY.motto[locale],
    foundingDate: COMPANY.founded,
    founder: {
      "@type": "Person",
      name: COMPANY.ceo.name[locale],
    },
    taxID: COMPANY.businessRegNo,
    email: COMPANY.contact.email,
    telephone: COMPANY.contact.phoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        locale === "ko"
          ? "테크노9로 35, 무선통신융합지원센터 209호"
          : "Room 209, 35 Techno 9-ro, Wireless Communication Convergence Support Center",
      addressLocality: locale === "ko" ? "유성구 대전광역시" : "Yuseong-gu, Daejeon",
      postalCode: COMPANY.contact.postalCode,
      addressCountry: "KR",
    },
  };
}
