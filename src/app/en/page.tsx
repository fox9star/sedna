import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: "SEDNA Co., Ltd. — Serve the Data, Network and AI",
  description:
    "Based in Daejeon Innopolis, Korea, SEDNA builds IoT, wireless network, and AI solutions for maritime safety, industrial disaster prevention, smart factories, security, blockchain, and protocol testbeds.",
});

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
