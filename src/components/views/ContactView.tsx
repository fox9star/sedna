import { ExternalLink, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { getUi } from "@/data/ui";
import type { Locale } from "@/data/types";
import { ContactForm } from "@/components/ContactForm";
import { CopyAddressButton } from "@/components/CopyAddressButton";

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const ui = getUi(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0068B7] dark:text-sky-400">
          {ui.contact.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {ui.contact.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {ui.contact.subheadline}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm locale={locale} />
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {ui.contact.infoTitle}
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0068B7] dark:text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">
                    {ui.contact.addressLabel}
                  </dt>
                  <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                    {COMPANY.contact.address[locale]}
                  </dd>
                  <div className="mt-2">
                    <CopyAddressButton
                      text={COMPANY.contact.address[locale]}
                      label={ui.contact.copyAddress}
                      copiedLabel={ui.contact.copied}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0068B7] dark:text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">
                    {ui.contact.phoneLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${COMPANY.contact.phoneIntl}`}
                      className="text-slate-600 hover:text-[#0068B7] dark:text-slate-300 dark:hover:text-sky-300"
                    >
                      {COMPANY.contact.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#0068B7] dark:text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">
                    {ui.contact.mobileLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:${COMPANY.contact.mobileIntl}`}
                      className="text-slate-600 hover:text-[#0068B7] dark:text-slate-300 dark:hover:text-sky-300"
                    >
                      {COMPANY.contact.mobile}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0068B7] dark:text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-slate-900 dark:text-white">
                    {ui.contact.emailLabel}
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${COMPANY.contact.email}`}
                      className="text-slate-600 hover:text-[#0068B7] dark:text-slate-300 dark:hover:text-sky-300"
                    >
                      {COMPANY.contact.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
              <a
                href={COMPANY.contact.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:text-slate-300"
              >
                {ui.contact.naverMap}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.contact.kakaoMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:text-slate-300"
              >
                {ui.contact.kakaoMap}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0068B7]/40 hover:text-[#0068B7] dark:border-slate-700 dark:text-slate-300"
              >
                {ui.contact.googleMap}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <iframe
              title={
                locale === "ko"
                  ? "주식회사 세드나 위치 지도 (무선통신융합지원센터)"
                  : "SEDNA Headquarters Location Map"
              }
              src={COMPANY.contact.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
