import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  organization?: unknown;
  email?: unknown;
  phone?: unknown;
  topic?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown; // honeypot
  locale?: unknown;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions from spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const locale = body.locale === "en" ? "en" : "ko";
  const name = cleanStr(body.name, 80);
  const organization = cleanStr(body.organization, 120);
  const email = cleanStr(body.email, 120);
  const phone = cleanStr(body.phone, 40);
  const topic = cleanStr(body.topic, 120) || "General Inquiry";
  const message = cleanStr(body.message, 3000);
  const consent = body.consent === true;

  if (!name || !email || !EMAIL_RE.test(email) || message.length < 10 || !consent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "ko"
            ? "필수 항목(성함, 올바른 이메일, 10자 이상 문의 내용, 개인정보 동의)을 확인해 주세요."
            : "Please verify required fields (name, valid email, message of at least 10 characters, and privacy consent).",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "jahn@sedna-lab.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "SEDNA Website <onboarding@resend.dev>";

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          locale === "ko"
            ? "메일 발송 API 키가 아직 설정되지 않았습니다."
            : "Email delivery is not configured yet.",
      },
      { status: 503 }
    );
  }

  const safeSubject = `[SEDNA 문의] ${topic.replace(/[\r\n]+/g, " ")} — ${name.replace(
    /[\r\n]+/g,
    " "
  )}`;
  const textBody = [
    `이름 / Name: ${name}`,
    `소속 / Org: ${organization || "-"}`,
    `이메일 / Email: ${email}`,
    `연락처 / Phone: ${phone || "-"}`,
    `분야 / Topic: ${topic}`,
    `언어 / Locale: ${locale}`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#0f172a">
      <h2 style="margin:0 0 12px;color:#0068B7">SEDNA 홈페이지 신규 문의</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;margin-bottom:16px">
        <tr><td style="padding:6px 0;font-weight:600;width:130px">성함</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">소속 / 회사</td><td>${escapeHtml(organization || "-")}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">이메일</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">연락처</td><td>${escapeHtml(phone || "-")}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600">문의 분야</td><td>${escapeHtml(topic)}</td></tr>
      </table>
      <div style="padding:14px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: safeSubject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ko"
              ? "메일 전송 서버에서 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
              : "Email server returned an error. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "ko"
            ? "네트워크 오류로 전송하지 못했습니다."
            : "Network error while sending your message.",
      },
      { status: 502 }
    );
  }
}
