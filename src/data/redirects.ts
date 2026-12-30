export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: true;
}

/**
 * 기존 WordPress(sedna-lab.com) URL → 리뉴얼 영문 클린 URL 301 리다이렉트 맵
 * 한글 경로는 RFC 3986 퍼센트 인코딩 형태로 통일해 Vercel/Netlify/Next.js 모두 안정적으로 매칭합니다.
 */
const enc = (s: string) =>
  s
    .split("/")
    .map((seg) => (seg ? encodeURIComponent(seg) : ""))
    .join("/");

export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  { source: enc("/소개"), destination: "/about", permanent: true },
  { source: enc("/연혁"), destination: "/projects", permanent: true },
  { source: enc("/주요업무"), destination: "/solutions", permanent: true },
  {
    source: enc("/스마트해양안전"),
    destination: "/solutions/smart-maritime-safety",
    permanent: true,
  },
  {
    source: enc("/산업현장-재해위험-징후-안전-모니터링"),
    destination: "/solutions/industrial-safety",
    permanent: true,
  },
  {
    source: enc("/스마트-팩토리1"),
    destination: "/solutions/smart-factory",
    permanent: true,
  },
  {
    source: enc("/스마트-팩토리"),
    destination: "/solutions/smart-factory",
    permanent: true,
  },
  {
    source: enc("/보안-솔루션"),
    destination: "/solutions/security",
    permanent: true,
  },
  {
    source: enc("/블록체인-기술"),
    destination: "/solutions/blockchain",
    permanent: true,
  },
  {
    source: enc("/빅데이터-솔루션1"),
    destination: "/solutions/big-data",
    permanent: true,
  },
  {
    source: enc("/빅데이터-솔루션"),
    destination: "/solutions/big-data",
    permanent: true,
  },
  {
    source: enc("/머신-러닝"),
    destination: "/solutions/machine-learning",
    permanent: true,
  },
  {
    source: "/elementor-369",
    destination: "/solutions/iot-platform",
    permanent: true,
  },
  {
    source: enc("/통신프로토콜-개발"),
    destination: "/solutions/communication-protocol",
    permanent: true,
  },
  { source: enc("/연락처"), destination: "/contact", permanent: true },
  { source: "/hello-world", destination: "/", permanent: true },
  { source: "/sedna-home", destination: "/", permanent: true },
  { source: "/category/uncategorized", destination: "/", permanent: true },
  { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
];
