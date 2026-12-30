import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { COMPANY } from "@/data/company";
import { SOLUTIONS, getLocalizedSolutionPath } from "@/data/solutions";
import { getUi, localePath } from "@/data/ui";
import type { Locale } from "@/data/types";
import { SednaLogo } from "./SednaLogo";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const ui = getUi(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href={localePath(locale, "/")}
              aria-label={locale === "ko" ? "주식회사 세드나 홈" : "SEDNA Home"}
            >
              <SednaLogo />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {COMPANY.tagline[locale]}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0068B7] dark:text-sky-400"
                  aria-hidden="true"
                />
                <span>{COMPANY.contact.address[locale]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0068B7] dark:text-sky-400"
                  aria-hidden="true"
                />
                <span>
                  <a
                    href={`tel:${COMPANY.contact.phoneIntl}`}
                    className="hover:text-[#0068B7] dark:hover:text-sky-300"
                  >
                    {COMPANY.contact.phone}
                  </a>
                  {" / "}
                  <a
                    href={`tel:${COMPANY.contact.mobileIntl}`}
                    className="hover:text-[#0068B7] dark:hover:text-sky-300"
                  >
                    {COMPANY.contact.mobile}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#0068B7] dark:text-sky-400"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {ui.footer.linksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  href={localePath(locale, "/about")}
                  className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/solutions")}
                  className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {ui.nav.solutions}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/projects")}
                  className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/contact")}
                  className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {ui.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/privacy")}
                  className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                >
                  {ui.nav.privacy}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {ui.footer.solutionsTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-400">
              {SOLUTIONS.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={getLocalizedSolutionPath(locale, item.slug)}
                    className="transition hover:text-[#0068B7] dark:hover:text-sky-300"
                  >
                    {item.shortTitle[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            {COMPANY.legalName[locale]} · {ui.footer.ceo}:{" "}
            {COMPANY.ceo.name[locale]} · {ui.footer.bizNo}:{" "}
            {COMPANY.businessRegNo}
          </p>
          <p>
            © {year} {COMPANY.legalName[locale]}. {ui.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
