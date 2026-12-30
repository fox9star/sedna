"use client";

import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { COMPANY } from "@/data/company";
import { getUi, localePath } from "@/data/ui";
import type { Locale } from "@/data/types";

interface ContactFormProps {
  locale: Locale;
}

const IS_STATIC_FORM = process.env.NEXT_PUBLIC_STATIC_FORM === "true";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "unconfigured"; mailtoUrl: string; staticMode?: boolean }
  | { status: "error"; message: string };

export function ContactForm({ locale }: ContactFormProps) {
  const ui = getUi(locale);
  const f = ui.contact.fields;

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>(ui.contact.topics[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const buildMailto = () => {
    const subject = `[SEDNA Inquiry] ${topic} - ${name}`;
    const body = [
      `${f.name}: ${name}`,
      organization ? `${f.organization}: ${organization}` : "",
      `${f.email}: ${email}`,
      phone ? `${f.phone}: ${phone}` : "",
      `${f.topic}: ${topic}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;

    if (IS_STATIC_FORM) {
      setState({
        status: "unconfigured",
        mailtoUrl: buildMailto(),
        staticMode: true,
      });
      return;
    }

    setState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          organization,
          email,
          phone,
          topic,
          message,
          consent,
          website,
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        configured?: boolean;
        error?: string;
      };

      if (res.ok) {
        setState({ status: "success" });
        setName("");
        setOrganization("");
        setEmail("");
        setPhone("");
        setMessage("");
        setConsent(false);
        return;
      }

      if (res.status === 503 && data.configured === false) {
        setState({ status: "unconfigured", mailtoUrl: buildMailto() });
        return;
      }

      setState({
        status: "error",
        message: data.error || ui.contact.errorFallback,
      });
    } catch {
      setState({ status: "error", message: ui.contact.errorFallback });
    }
  };

  const inputCls =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068B7] focus:outline-none focus:ring-2 focus:ring-[#0068B7]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/70"
      noValidate={false}
    >
      <h2 className="text-xl font-bold text-slate-950 dark:text-white">
        {ui.contact.formTitle}
      </h2>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
        {ui.contact.formSubtitle}
      </p>

      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            {f.name} <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor="contact-org"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            {f.organization}
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            maxLength={120}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder={f.organizationPlaceholder}
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            {f.email} <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            {f.phone}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className={inputCls}
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-topic"
          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          {f.topic}
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputCls}
        >
          {ui.contact.topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          {f.message} <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          minLength={10}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={f.messagePlaceholder}
          className={inputCls}
        />
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0068B7] focus:ring-[#0068B7]"
        />
        <label
          htmlFor="contact-consent"
          className="text-xs leading-relaxed text-slate-600 dark:text-slate-400"
        >
          {f.consent}{" "}
          <Link
            href={localePath(locale, "/privacy")}
            className="font-semibold text-[#0068B7] underline underline-offset-2 dark:text-sky-400"
          >
            {f.consentLink}
          </Link>
        </label>
      </div>

      {state.status === "success" ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{ui.contact.successTitle}</p>
            <p className="mt-0.5 text-xs opacity-90">{ui.contact.successBody}</p>
          </div>
        </div>
      ) : null}

      {state.status === "unconfigured" ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-amber-300/70 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {state.staticMode
                  ? ui.contact.staticFallbackTitle
                  : ui.contact.notConfiguredTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {state.staticMode
                  ? ui.contact.staticFallbackBody
                  : ui.contact.notConfiguredBody}
              </p>
              <a
                href={state.mailtoUrl}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0068B7] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#005596] dark:bg-sky-500 dark:text-slate-950"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.contact.openMailClient}
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {state.status === "error" ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={state.status === "submitting" || !consent}
        className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0068B7] px-6 text-sm font-semibold text-white transition hover:bg-[#005596] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {state.status === "submitting" ? f.submitting : f.submit}
      </button>
    </form>
  );
}
