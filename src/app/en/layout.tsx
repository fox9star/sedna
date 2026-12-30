import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocumentShell } from "@/components/DocumentShell";
import { SITE_URL } from "@/data/company";
import "../globals.css";

const googleVerify = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const naverVerify = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SEDNA Co., Ltd. — Data · Network · AI",
    template: "%s | SEDNA Co., Ltd.",
  },
  description:
    "SEDNA Co., Ltd. engineers IoT, wireless network, and AI solutions covering smart maritime safety, industrial disaster prevention, smart factories, security, blockchain, big data, ML/AI, and protocol testbeds.",
  verification: {
    ...(googleVerify ? { google: googleVerify } : {}),
    ...(naverVerify
      ? { other: { "naver-site-verification": naverVerify } }
      : {}),
  },
};

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}
