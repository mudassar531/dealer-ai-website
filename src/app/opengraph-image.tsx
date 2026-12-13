import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { getContent } from "@/lib/content";

export const alt = `${site.name}: the AI front desk for every rooftop`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { trial } = await getContent();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0c1b33",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="68" height="68" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="13" fill="#10b981" />
            <path d="M11 25 24 13.5 37 25" fill="none" stroke="#06281d" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M24 23.5c.7 3.6 1.9 4.8 5.5 5.5-3.6.7-4.8 1.9-5.5 5.5-.7-3.6-1.9-4.8-5.5-5.5 3.6-.7 4.8-1.9 5.5-5.5Z"
              fill="#ffffff"
            />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
            Rooftop<span style={{ color: "#34d399" }}>IQ</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.04, maxWidth: 1000 }}>
            Your store closes at 8. Your customers don&apos;t.
          </div>
          <div style={{ fontSize: 30, color: "#a7f3d0" }}>
            AI that answers every call, text and chat, and books it into your CRM.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              padding: "12px 24px",
              borderRadius: 999,
              background: "#10b981",
              color: "#071224",
            }}
          >
            {`${trial.days}-day free trial`}
          </div>
          <div style={{ fontSize: 26, color: "#cbd5e1" }}>{`with ${trial.engineers} dedicated engineers`}</div>
        </div>
      </div>
    ),
    size,
  );
}
