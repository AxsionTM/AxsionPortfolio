import { ImageResponse } from "next/og";

export const alt = "AxsionTM — Junior Full-stack Developer Portfolio";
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
          padding: "64px 72px",
          background:
            "radial-gradient(900px 600px at 15% 0%, rgba(124,58,237,0.55), transparent 60%), radial-gradient(700px 500px at 95% 100%, rgba(232,121,249,0.35), transparent 60%), #05030a",
          color: "#f5f1ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 22,
              border: "1px solid rgba(192,132,252,0.45)",
              background: "rgba(168,85,247,0.16)",
              color: "#e879f9",
              fontSize: 46,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
            Axsion<span style={{ color: "#c084fc" }}>TM</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 22,
              color: "#6ee7b7",
              border: "1px solid rgba(110,231,183,0.3)",
              borderRadius: 999,
              padding: "8px 18px",
              alignSelf: "flex-start",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#34d399" }} />
            Open to work
          </div>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            Maxim
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 54,
              fontWeight: 600,
              letterSpacing: -2,
              color: "#c084fc",
            }}
          >
            Junior Full-stack Developer
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#a79bbd", marginTop: 6 }}>
            Web apps · APIs · Databases · Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#a79bbd",
            borderTop: "1px solid rgba(168,130,255,0.18)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex" }}>github.com/AxsionTM</div>
          <div style={{ display: "flex", color: "#c084fc", letterSpacing: 4 }}>CODE. LEARN. GROW.</div>
        </div>
      </div>
    ),
    size
  );
}
