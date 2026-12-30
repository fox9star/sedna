# 주식회사 세드나 (SEDNA) 리뉴얼 홈페이지

`https://sedna-lab.com/` 기존 WordPress 기반 홈페이지를 **Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript** 기반으로 전면 재구축한 다국어(KR/EN) 웹 프로젝트입니다.

## 주요 개선 사항

- **이미지 슬라이드 → HTML/CSS/SVG 전환**: 기존 PPT 캡처 JPG 이미지(~3.3MB)로만 제공되던 9대 솔루션, 연혁, 조직도를 검색 가능하고 모바일에 최적화된 시맨틱 HTML과 반응형 아키텍처 다이어그램으로 재구축
- **완전한 다국어(KR / EN)**: 기본 한국어(`/`, `/about`, `/solutions`, `/solutions/[slug]`, `/projects`, `/contact`, `/privacy`)와 미러링된 영문(`/en/...`) 및 `hreflang` 자동 생성
- **라이트 기본 + 다크 모드 전환**: FOUC 없는 초기 테마 스크립트 및 `localStorage` 저장 지원
- **브랜드 자산 현대화**: 기존 `Sedna` 블루·레드 육각형(Data·Network·AI) 정체성을 계승한 선명한 벡터 SVG 로고, `icon.svg` 파비콘, 동적 `opengraph-image.tsx` (1200×630)
- **SEO · URL 위생**: 모든 페이지 고유 `<h1>`, `title`, `description`, `canonical`, `og:*`, JSON-LD(`Organization`, `Service`), `sitemap.xml`, `robots.txt` 자동 생성 + 기존 WordPress URL 19종 **301 리다이렉트**
- **콘텐츠 정확성 복구**: 조직도 구 주소·개인 메일 통합, 지도 검색어 오타(`무선융합지원센터` → `무선통신융합지원센터`), 슬라이드 오탈자(`Devic`, `Messaage`, `OPT`, 복붙 오타) 수정, 레거시 `MD5/SHA-1` → `SHA-256` 안내 반영
- **온라인 문의 + 보안**: 유효성 검사·허니팟·개인정보 동의 포함 문의 폼 (`/api/contact`, Resend API 연동, 미설정 시 `mailto:` 안전 폴백) + 개인정보처리방침 + 보안 응답 헤더(`HSTS`, `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)

## 로컬 실행 방법

> **Google Drive 폴더 안내**: 현재 경로(`G:\내 드라이브\...`)는 Google Drive 가상 파일시스템(DriveFS)이라 `node_modules` 대량 파일 쓰기 시 `EBADF` 오류가 발생할 수 있습니다. 로컬 개발 시에는 **일반 NTFS 폴더**(예: `C:\dev\sedna-homepage`)로 복사하거나 GitHub에서 클론해 실행하세요.

```bash
cp .env.example .env.local
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` (한국어), `http://localhost:3000/en` (영문) 확인.

## 최신 정보 수정 위치 (데이터 단일 관리)

- **회사 정보·연혁·R&D 실적·임직원 수·연락처**: [`src/data/company.ts`](src/data/company.ts)
- **9대 솔루션 상세·아키텍처 다이어그램**: [`src/data/solutions.ts`](src/data/solutions.ts)
- **국문·영문 UI 문구 및 개인정보처리방침**: [`src/data/ui.ts`](src/data/ui.ts)
- **기존 WordPress 301 리다이렉트 목록**: [`src/data/redirects.ts`](src/data/redirects.ts)

## 배포 안내 (Vercel / Netlify)

### 공통 환경변수
| 변수명 | 설명 |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | 배포 도메인 (예: `https://sedna-lab.com`) |
| `RESEND_API_KEY` | 문의 폼 메일 자동 발송용 [Resend](https://resend.com) API 키 |
| `CONTACT_TO_EMAIL` | 문의 수신 이메일 (기본 `jahn@sedna-lab.com`) |
| `CONTACT_FROM_EMAIL` | 발신자 주소 (도메인 인증 후 `noreply@sedna-lab.com` 권장) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console 소유권 확인 코드 (선택) |
| `NEXT_PUBLIC_NAVER_SITE_VERIFICATION` | 네이버 서치어드바이저 소유권 확인 코드 (선택) |

### Vercel 배포
1. GitHub 저장소에 코드를 푸시하고 Vercel에서 Import (`vercel.json`에 서울 리전 `icn1` 및 보안 헤더 기본 설정됨).
2. Project Settings → Environment Variables에 위 환경변수 입력 후 Deploy.
3. Domains에 `sedna-lab.com` 및 `www.sedna-lab.com` 추가 후 안내되는 DNS 레코드(`A` / `CNAME`) 반영.

### Netlify 배포
1. GitHub 저장소를 Netlify에 연결 (`netlify.toml`에 `@netlify/plugin-nextjs`, 보안 헤더, 301 리다이렉트 기본 설정됨).
2. Site configuration → Environment variables에 위 환경변수 입력 (`netlify.toml`이 아닌 UI/CLI에 입력해야 런타임 함수에서 접근 가능).
3. Domain management에 `sedna-lab.com` 추가 후 DNS 전환 및 SSL 발급 확인.

### 도메인 전환 후 SEO 마무리
1. 기존 WordPress 사이트 DB/파일 전체 백업 유지.
2. Google Search Console 및 네이버 서치어드바이저에 `https://sedna-lab.com/sitemap.xml` 제출.
3. 기존 주요 URL(`/소개`, `/연혁`, `/elementor-369`, `/스마트-팩토리1` 등)이 `301`로 정상 이동하는지 확인.
