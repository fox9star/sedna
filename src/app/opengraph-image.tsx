import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "SEDNA Co., Ltd. — Serve the Data, Network and AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070D19",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(56,189,248,0.22), transparent 42%), radial-gradient(circle at 18% 82%, rgba(225,29,72,0.16), transparent 40%)",
          padding: "68px 76px",
          color: "#F8FAFC",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <path d="M32 7L43 13.5V26.5L32 33L21 26.5V13.5L32 7Z" fill="#E11D48" />
            <path d="M20.5 27.5L31.5 34V47L20.5 53.5L9.5 47V34L20.5 27.5Z" fill="#0068B7" />
            <path d="M43.5 27.5L54.5 34V47L43.5 53.5L32.5 47V34L43.5 27.5Z" fill="#38BDF8" />
            <circle cx="32" cy="20" r="3" fill="#FFFFFF" />
            <circle cx="20.5" cy="40.5" r="3" fill="#FFFFFF" />
            <circle cx="43.5" cy="40.5" r="3" fill="#FFFFFF" />
          </svg>
          <div style={{ display: "flex", fontSize: 42, fontWeight: 800, letterSpacing: -1 }}>
            <span style={{ color: "#38BDF8" }}>Se</span>
            <span style={{ color: "#FB7185" }}>dna</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#38BDF8",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Serve the Data, Network and AI
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.5,
              maxWidth: 940,
            }}
          >
            IoT, Wireless Network & AI Solutions
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", maxWidth: 860 }}>
            Maritime Safety · Industrial Disaster Prevention · Smart Factory · Security · Protocol Testbeds
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148,163,184,0.28)",
            paddingTop: 24,
            fontSize: 20,
            color: "#94A3B8",
          }}
        >
          <span>SEDNA Co., Ltd. · Daejeon Innopolis, Korea</span>
          <span style={{ color: "#E2E8F0", fontWeight: 600 }}>sedna-lab.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
