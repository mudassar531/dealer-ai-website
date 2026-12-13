import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: AI voice agents, chatbots and CRM for car dealerships`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "radial-gradient(circle at 30% 0%, #1c38db 0%, #0b1226 45%, #060b1a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #3a66ff, #1c38db)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <div style={{ width: 5, height: 18, background: "white", borderRadius: 3 }} />
            <div style={{ width: 5, height: 30, background: "white", borderRadius: 3 }} />
            <div style={{ width: 5, height: 20, background: "white", borderRadius: 3 }} />
            <div style={{ width: 12, height: 12, background: "#fbbf24", borderRadius: 6, marginLeft: 4 }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, maxWidth: 1000 }}>
            Turn every call, click and chat into a booked appointment.
          </div>
          <div style={{ fontSize: 30, color: "#bfd3ff" }}>
            AI voice agents · Chatbots · Dealer CRM · Lead generation
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Answers 24/7", "Books into your CRM", "Done-for-you setup"].map((t) => (
            <div
              key={t}
              style={{
                fontSize: 24,
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
