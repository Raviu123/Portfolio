import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS, LaunchStage } from "../shared/LaunchChrome";

export const OfflineDocProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const leftS = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const rightS = spring({
    frame: frame - Math.floor(durationInFrames * 0.4),
    fps,
    config: { damping: 14 },
  });

  return (
    <LaunchStage
      accent="#0d9488"
      sectionTag="THE PROBLEM  •  PRIVACY & CONNECTIVITY"
      projectTitle="OfflineDocAI"
    >
      <h2 style={{ fontSize: 40, fontWeight: 800, margin: "0 0 26px 0", letterSpacing: "-0.02em" }}>
        Cloud AI Breaks When Data Is Private or Signal Drops
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, flex: 1 }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #fca5a5",
            borderRadius: 22,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: leftS,
            translate: `${(1 - leftS) * -28}px 0px`,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, color: "#dc2626", letterSpacing: "0.08em" }}>
            PRIVACY BLOCKER
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1.25 }}>
            Legal contracts, medical records &amp; internal PDFs cannot be uploaded to cloud APIs.
          </div>
          <div style={{ backgroundColor: "#fef2f2", padding: "12px 16px", borderRadius: 12, fontSize: 16, fontWeight: 700, color: "#991b1b" }}>
            ✕ Zero cloud data exposure allowed
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #fde68a",
            borderRadius: 22,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: rightS,
            translate: `${(1 - rightS) * 28}px 0px`,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, color: "#d97706", letterSpacing: "0.08em" }}>
            OFFLINE REALITY
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1.25 }}>
            Flights, field sites, and poor mobile reception make cloud chatbots unusable.
          </div>
          <div style={{ backgroundColor: "#fffbeb", padding: "12px 16px", borderRadius: 12, fontSize: 16, fontWeight: 700, color: "#92400e" }}>
            ✕ Requires 100% local on-device AI
          </div>
        </div>
      </div>
    </LaunchStage>
  );
};

export const OfflineDocShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const stages = [
    { label: "1. PDF / DOCX Extract", detail: "128-token chunks + page numbers" },
    { label: "2. ONNX 384-d Vectors", detail: "MiniLM / BGE local embeddings" },
    { label: "3. Hybrid RRF Search", detail: "Dense Cosine + Okapi BM25" },
    { label: "4. llama.cpp Inference", detail: "0.5B–1.5B GGUF on ARM NEON" },
  ];

  const answer = "Full-time staff receive twenty days of paid annual leave in their first year [Source 1, Page 4].";
  const streamStart = Math.floor(durationInFrames * 0.45);
  const chars = Math.min(answer.length, Math.floor(Math.max(0, frame - streamStart) * 0.75));

  return (
    <LaunchStage
      accent="#0d9488"
      sectionTag="PRODUCT LAUNCH  •  ON-DEVICE ANDROID RAG"
      projectTitle="OfflineDocAI"
    >
      <div style={{ display: "flex", gap: 28, flex: 1, alignItems: "stretch" }}>
        {/* Left: Android Phone Mockup */}
        <div
          style={{
            flex: 0.95,
            backgroundColor: "#0f172a",
            borderRadius: 30,
            padding: 14,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#ffffff",
              borderRadius: 20,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>OfflineDocAI</span>
              <span
                style={{
                  backgroundColor: "#f0fdfa",
                  color: "#0f766e",
                  border: "1px solid #99f6e4",
                  padding: "4px 10px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                AIRPLANE MODE
              </span>
            </div>

            <div
              style={{
                backgroundColor: "#f1f5f9",
                borderRadius: 12,
                padding: "12px 14px",
                fontSize: 15,
                fontWeight: 700,
                color: "#1e293b",
              }}
            >
              “How many days of paid leave do staff get?”
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: "#f0fdfa",
                border: "1.5px solid #5eead4",
                borderRadius: 14,
                padding: 16,
                fontSize: 17,
                fontWeight: 600,
                color: "#134e4a",
                lineHeight: 1.5,
              }}
            >
              {answer.slice(0, chars)}
              <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>|</span>
            </div>

            <div style={{ fontSize: 13, fontFamily: FONTS.MONO, color: "#0f766e", fontWeight: 700 }}>
              0 bytes sent to cloud • Verified Citation
            </div>
          </div>
        </div>

        {/* Right: 4-Stage On-Device Pipeline */}
        <div
          style={{
            flex: 1.15,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          {stages.map((st, i) => {
            const s = spring({
              frame: frame - (8 + i * Math.floor(durationInFrames * 0.14)),
              fps,
              config: { damping: 14 },
            });
            const active = interpolate(frame, [i * 40, i * 40 + 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={st.label}
                style={{
                  flex: 1,
                  backgroundColor: active > 0.5 ? "#f0fdfa" : "#ffffff",
                  border: `2px solid ${active > 0.5 ? "#0d9488" : "#e5e4de"}`,
                  borderRadius: 16,
                  padding: "14px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: s,
                  translate: `${(1 - s) * 24}px 0px`,
                }}
              >
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{st.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: "#475569", marginTop: 2 }}>{st.detail}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0d9488" }}>LOCAL ✓</div>
              </div>
            );
          })}
        </div>
      </div>
    </LaunchStage>
  );
};
