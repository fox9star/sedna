import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: "Contact",
  description:
    "Contact SEDNA Co., Ltd. in Daejeon Innopolis, Korea. Tel +82-42-825-2855, Email jahn@sedna-lab.com.",
});

export default function EnglishContactPage() {
  return <ContactView locale="en" />;
}
