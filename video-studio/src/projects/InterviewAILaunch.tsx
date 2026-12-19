import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LaunchStage } from "../shared/LaunchChrome";

export const InterviewProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const leftS = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const rightS = spring({
    frame: frame - Math.floor(durationInFrames * 0.42),
    fps,
    config: { damping: 14 },
  });

  return (
    <LaunchStage
      accent="#7c3aed"
      sectionTag="THE PROBLEM  •  INTERVIEW PREP GAP"
      projectTitle="AI Interview Prep Platform"
    >
      <h2 style={{ fontSize: 40, fontWeight: 800, margin: "0 0 26px 0", letterSpacing: "-0.02em" }}>
        Static Question Lists Don&apos;t Build Real Interview Confidence
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, flex: 1 }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #e5e4de",
            borderTop: "7px solid #7c3aed",
            borderRadius: 20,
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: leftS,
            translate: `${(1 - leftS) * -28}px 0px`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: "#7c3aed" }}>GENERIC PREP</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", lineHeight: 1.3 }}>
            Flashcards ignore your target Job Description and never test live spoken answers.
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#64748b" }}>
            Real interviews happen out loud under time pressure.
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #e5e4de",
            borderTop: "7px solid #d97706",
            borderRadius: 20,
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: rightS,
            translate: `${(1 - rightS) * 28}px 0px`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, color: "#d97706" }}>UNVERIFIED QUIZZES</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", lineHeight: 1.3 }}>
            Client-side aptitude tests repeat the same items and expose answer keys.
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#64748b" }}>
            Candidates need honest, server-graded readiness metrics.
          </div>
        </div>
      </div>
    </LaunchStage>
  );
};

export const InterviewShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const bars = Array.from({ length: 18 }, (_, i) => i);
  const rightCard = spring({
    frame: frame - Math.floor(durationInFrames * 0.35),
    fps,
    config: { damping: 14 },
  });
  const timerProgress = interpolate(frame, [0, durationInFrames], [100, 22]);

  return (
    <LaunchStage
      accent="#7c3aed"
      sectionTag="PRODUCT LAUNCH  •  VOICE + APTITUDE STUDIO"
      projectTitle="AI Interview Prep Platform"
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 24, flex: 1 }}>
        {/* Left: Live Vapi Voice Mock Interview */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #c4b5fd",
            borderRadius: 22,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#7c3aed" }}>
              LIVE VAPI VOICE INTERVIEW
            </span>
            <span
              style={{
                backgroundColor: "#f5f3ff",
                color: "#6d28d9",
                padding: "4px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              JD-TAILORED
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#f5f3ff",
              borderRadius: 16,
              height: 150,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {bars.map((i) => {
              const h = 18 + Math.abs(Math.sin(frame * 0.2 + i * 0.6)) * 82;
              return (
                <div
                  key={i}
                  style={{
                    width: 9,
                    height: h,
                    borderRadius: 999,
                    backgroundColor: "#7c3aed",
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "#f8fafc",
              borderRadius: 12,
              padding: 14,
              fontSize: 16,
              fontWeight: 600,
              color: "#1e293b",
              lineHeight: 1.4,
            }}
          >
            “Walk me through how you’d scale a FastAPI service with Redis caching.”
          </div>
        </div>

        {/* Right: Server-Graded Aptitude & Readiness */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #e5e4de",
            borderRadius: 22,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: rightCard,
            translate: `${(1 - rightCard) * 24}px 0px`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#0d9488" }}>
              APTITUDE ENGINE
            </span>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#475569" }}>
              60s / Question
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width="92" height="92" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#0d9488"
                strokeWidth="10"
                strokeDasharray="264"
                strokeDashoffset={264 * (1 - timerProgress / 100)}
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="56" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">
                {Math.max(12, Math.round((timerProgress / 100) * 60))}s
              </text>
            </svg>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#0f172a", lineHeight: 1.4 }}>
              • Options permuted per attempt
              <br />• Anti-repeat question draw
              <br />• Graded strictly server-side
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ecfdf5",
              border: "1.5px solid #6ee7b7",
              borderRadius: 14,
              padding: "14px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: "#065f46" }}>
              Rubric &amp; Readiness Report
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#047857" }}>92%</span>
          </div>
        </div>
      </div>
    </LaunchStage>
  );
};
