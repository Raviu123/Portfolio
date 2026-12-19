import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, LaunchStage } from "../shared/LaunchChrome";

export const DataVizProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const card1 = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - Math.floor(durationInFrames * 0.25), fps, config: { damping: 14 } });
  const card3 = spring({ frame: frame - Math.floor(durationInFrames * 0.5), fps, config: { damping: 14 } });

  return (
    <LaunchStage
      accent="#2563eb"
      sectionTag="THE PROBLEM  •  WHY TEAMS GET STUCK"
      projectTitle="DataViz AI"
    >
      <h2 style={{ fontSize: 40, fontWeight: 800, margin: "0 0 24px 0", letterSpacing: "-0.02em" }}>
        Raw Data Is Easy to Collect. Hard to Explain.
      </h2>
      <div style={{ display: "flex", gap: 26, flex: 1, alignItems: "stretch" }}>
        {/* Messy spreadsheet + SQL error visual */}
        <div
          style={{
            flex: 1.15,
            backgroundColor: "#ffffff",
            border: "2px solid #e5e4de",
            borderRadius: 20,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: card1,
            translate: `${(1 - card1) * -32}px 0px`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: "#64748b" }}>
            TRADITIONAL WORKFLOW
          </div>
          <div
            style={{
              backgroundColor: "#f8fafc",
              border: "1.5px solid #e2e8f0",
              borderRadius: 12,
              padding: 14,
              fontFamily: FONTS.MONO,
              fontSize: 14,
              color: "#334155",
              lineHeight: 1.6,
            }}
          >
            <div>sales_q3_final_v2_CLEAN.xlsx (480k rows)</div>
            <div style={{ color: "#dc2626", fontWeight: 700, marginTop: 6 }}>
              ERR: column &quot;rev_net&quot; does not exist — line 14
            </div>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#f1f5f9",
              borderRadius: 14,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: card2,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>
              Static BI Dashboard
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 110 }}>
              {[75, 82, 79, 34, 41].map((h, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    backgroundColor: i === 3 ? "#ef4444" : "#cbd5e1",
                    borderRadius: "6px 6px 0 0",
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#dc2626" }}>
              “Revenue dropped 45% here — but why?”
            </div>
          </div>
        </div>

        {/* Pain summary */}
        <div
          style={{
            flex: 0.9,
            backgroundColor: "#fef2f2",
            border: "2px solid #fca5a5",
            borderRadius: 20,
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
            opacity: card3,
            scale: `${0.94 + card3 * 0.06}`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: "#dc2626", letterSpacing: "0.08em" }}>
            HOURS LOST DAILY
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1.25 }}>
            Cleaning files, debugging SQL, and guessing root causes across 3 different tools.
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#7f1d1d" }}>
            Teams need answers—not another spreadsheet.
          </div>
        </div>
      </div>
    </LaunchStage>
  );
};

export const DataVizShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const sql = "SELECT region, SUM(revenue) AS total FROM sales GROUP BY 1 ORDER BY 2 DESC;";
  const typed = Math.min(sql.length, Math.floor(frame * 0.85));
  const bars = [
    { label: "NA", val: 0.88 },
    { label: "EU", val: 0.64 },
    { label: "APAC", val: 0.95 },
    { label: "LATAM", val: 0.48 },
    { label: "MEA", val: 0.56 },
  ];

  const aiCard = spring({
    frame: frame - Math.floor(durationInFrames * 0.48),
    fps,
    config: { damping: 14 },
  });

  return (
    <LaunchStage
      accent="#2563eb"
      sectionTag="PRODUCT LAUNCH  •  AUTONOMOUS ANALYTICS"
      projectTitle="DataViz AI"
    >
      <div
        style={{
          flex: 1,
          backgroundColor: "#ffffff",
          border: "2px solid #cbd5e1",
          borderRadius: 20,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* App Top Bar */}
        <div
          style={{
            backgroundColor: "#f8fafc",
            borderBottom: "1.5px solid #e2e8f0",
            padding: "12px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#2563eb" }} />
            <span style={{ fontSize: 15, fontWeight: 800 }}>DataViz AI Workspace</span>
            <span style={{ fontSize: 13, color: "#64748b", fontFamily: FONTS.MONO }}>
              sales_2026.parquet (1.4M rows)
            </span>
          </div>
          <div
            style={{
              backgroundColor: "#ecfdf5",
              color: "#047857",
              border: "1px solid #a7f3d0",
              padding: "4px 12px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            DuckDB Sandbox • 0.8ms
          </div>
        </div>

        {/* App Body */}
        <div style={{ flex: 1, display: "flex", padding: 20, gap: 20 }}>
          {/* Left: Live SQL + Chart */}
          <div style={{ flex: 1.35, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                backgroundColor: "#0f172a",
                color: "#e2e8f0",
                borderRadius: 12,
                padding: "12px 16px",
                fontFamily: FONTS.MONO,
                fontSize: 14,
                minHeight: 46,
              }}
            >
              <span style={{ color: "#60a5fa", fontWeight: 700 }}>ReAct SQL &gt; </span>
              {sql.slice(0, typed)}
              <span style={{ opacity: frame % 18 < 9 ? 1 : 0 }}>_</span>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: "#f8fafc",
                border: "1.5px solid #e2e8f0",
                borderRadius: 14,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", marginBottom: 14 }}>
                Regional Revenue Breakdown (13 Recharts Widgets)
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 18 }}>
                {bars.map((b, i) => {
                  const h = interpolate(frame, [28 + i * 10, 72 + i * 10], [0.06, b.val], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <div key={b.label} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: "100%",
                          height: `${h * 82}%`,
                          backgroundColor: i === 2 ? "#2563eb" : "#93c5fd",
                          borderRadius: "8px 8px 0 0",
                        }}
                      />
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#475569" }}>{b.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Forensic AI Insight */}
          <div
            style={{
              flex: 0.9,
              backgroundColor: "#eff6ff",
              border: "2px solid #93c5fd",
              borderRadius: 16,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: aiCard,
              translate: `${(1 - aiCard) * 24}px 0px`,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#1d4ed8", letterSpacing: "0.06em" }}>
                ASK AI ABOUT THIS CHART
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginTop: 10, lineHeight: 1.3 }}>
                APAC grew +38% QoQ driven by Enterprise renewals.
              </div>
              <div style={{ fontSize: 15, color: "#334155", marginTop: 12, lineHeight: 1.5 }}>
                • Auto-corrected SQL join on customer_tier
                <br />• 6-Tier Executive Report ready to export
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                borderRadius: 10,
                padding: "10px 14px",
                textAlign: "center",
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              SSE Reasoning Streamed Live ✓
            </div>
          </div>
        </div>
      </div>
    </LaunchStage>
  );
};
