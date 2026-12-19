import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const { fontFamily: SANS } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: MONO } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const FONTS = { SANS, MONO };

export interface SceneTiming {
  key: string;
  file: string;
  durationFrames: number;
  voiceSec: number;
}

export interface LaunchConfig {
  id: "datavizai" | "offlinedocai" | "interviewai";
  title: string;
  badge: string;
  hookLine: string;
  tagline: string;
  accent: string;
  accentSoft: string;
  metrics: string[];
  stackTitle: string;
  stackPillars: { layer: string; items: string[]; color: string; bg: string }[];
  outroTitle: string;
  flowSteps: { step: string; detail: string; color: string }[];
  scenes: SceneTiming[];
  transitionFrames: number;
}

export function LaunchStage({
  children,
  accent,
  sectionTag,
  projectTitle,
}: {
  children: React.ReactNode;
  accent: string;
  sectionTag: string;
  projectTitle: string;
}) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.022], {
    extrapolateRight: "clamp",
  });
  const orbShift = interpolate(frame, [0, durationInFrames], [-35, 35]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: SANS,
        color: "#0f172a",
        overflow: "hidden",
      }}
    >
      {/* Subtle pastel radial wash */}
      <div
        style={{
          position: "absolute",
          right: -110 + orbShift,
          top: -120,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}16 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -100 - orbShift * 0.6,
          bottom: -140,
          width: 440,
          height: 440,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}10 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: accent,
        }}
      />
      <AbsoluteFill
        style={{
          padding: "40px 60px",
          display: "flex",
          flexDirection: "column",
          scale: `${camScale}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #e5e4de",
            paddingBottom: 14,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.09em",
              color: accent,
            }}
          >
            {sectionTag}
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#64748b" }}>
            {projectTitle}
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// Two-beat kinetic launch intro: Hook line -> Product Title + Badges
export function LaunchIntroScene({ data }: { data: LaunchConfig }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const beat2Start = Math.floor(durationInFrames * 0.36);

  const hookOpacity = interpolate(
    frame,
    [4, 16, beat2Start - 10, beat2Start + 2],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const hookScale = interpolate(frame, [4, 20], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const badgeS = spring({
    frame: frame - beat2Start,
    fps,
    config: { damping: 14 },
  });
  const titleS = spring({
    frame: frame - (beat2Start + 8),
    fps,
    config: { damping: 14 },
  });
  const tagS = spring({
    frame: frame - (beat2Start + 18),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: SANS,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: data.accent,
        }}
      />
      {/* Beat 1: Bold Hook Statement */}
      <div
        style={{
          position: "absolute",
          textAlign: "center",
          maxWidth: 940,
          opacity: hookOpacity,
          scale: `${hookScale}`,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "#0f172a",
            letterSpacing: "-0.025em",
            lineHeight: 1.2,
          }}
        >
          {data.hookLine}
        </div>
      </div>

      {/* Beat 2: Product Launch Reveal */}
      <div
        style={{
          position: "relative",
          textAlign: "center",
          maxWidth: 980,
          opacity: frame >= beat2Start ? 1 : 0,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: data.accentSoft,
            color: data.accent,
            border: `2px solid ${data.accent}44`,
            padding: "9px 22px",
            borderRadius: 999,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.1em",
            scale: `${badgeS}`,
            marginBottom: 22,
          }}
        >
          {data.badge}
        </div>
        <h1
          style={{
            fontSize: 78,
            fontWeight: 800,
            color: "#0f172a",
            margin: 0,
            letterSpacing: "-0.03em",
            translate: `0px ${(1 - titleS) * 28}px`,
            opacity: titleS,
          }}
        >
          {data.title}
        </h1>
        <p
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "#475569",
            marginTop: 18,
            lineHeight: 1.4,
            translate: `0px ${(1 - tagS) * 20}px`,
            opacity: tagS,
          }}
        >
          {data.tagline}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            marginTop: 34,
          }}
        >
          {data.metrics.map((m, i) => {
            const ms = spring({
              frame: frame - (beat2Start + 26 + i * 7),
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={m}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #e2e0d8",
                  borderRadius: 12,
                  padding: "11px 20px",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#1e293b",
                  opacity: ms,
                  translate: `0px ${(1 - ms) * 14}px`,
                }}
              >
                {m}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function LaunchStackScene({ data }: { data: LaunchConfig }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const interval = Math.floor(durationInFrames * 0.14);

  return (
    <LaunchStage
      accent={data.accent}
      sectionTag="ARCHITECTURE & TECH STACK"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 40,
          fontWeight: 800,
          margin: "0 0 26px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.stackTitle}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 18,
          flex: 1,
        }}
      >
        {data.stackPillars.map((pillar, i) => {
          const s = spring({
            frame: frame - (6 + i * interval),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={pillar.layer}
              style={{
                backgroundColor: "#ffffff",
                border: "2px solid #e5e4de",
                borderTop: `7px solid ${pillar.color}`,
                borderRadius: 18,
                padding: "22px 18px",
                translate: `0px ${(1 - s) * 26}px`,
                opacity: s,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: pillar.color,
                  letterSpacing: "0.06em",
                }}
              >
                {pillar.layer.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {pillar.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      backgroundColor: pillar.bg,
                      border: `1.5px solid ${pillar.color}30`,
                      borderRadius: 10,
                      padding: "10px 13px",
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#0f172a",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </LaunchStage>
  );
}

export function LaunchOutroScene({ data }: { data: LaunchConfig }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const lineProgress = interpolate(
    frame,
    [8, Math.floor(durationInFrames * 0.65)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const stepInterval = Math.floor(durationInFrames * 0.14);

  return (
    <LaunchStage
      accent={data.accent}
      sectionTag="HOW IT WORKS  •  LAUNCH SUMMARY"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 40,
          fontWeight: 800,
          margin: "0 0 26px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.outroTitle}
      </h2>

      <div
        style={{
          height: 8,
          backgroundColor: "#e5e4de",
          borderRadius: 999,
          marginBottom: 28,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${lineProgress}%`,
            backgroundColor: data.accent,
            borderRadius: 999,
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 18,
          flex: 1,
        }}
      >
        {data.flowSteps.map((st, i) => {
          const s = spring({
            frame: frame - (6 + i * stepInterval),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={st.step}
              style={{
                backgroundColor: "#ffffff",
                border: `2px solid ${st.color}44`,
                borderRadius: 18,
                padding: "22px 18px",
                scale: `${0.92 + s * 0.08}`,
                opacity: s,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  backgroundColor: st.color,
                  color: "#ffffff",
                  fontSize: 18,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                {i + 1}
              </div>
              <div
                style={{
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: 8,
                }}
              >
                {st.step}
              </div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 500,
                  color: "#475569",
                  lineHeight: 1.4,
                }}
              >
                {st.detail}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 18,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 16,
          fontWeight: 700,
          color: "#64748b",
          opacity: interpolate(
            frame,
            [Math.floor(durationInFrames * 0.55), Math.floor(durationInFrames * 0.78)],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          ),
        }}
      >
        <span style={{ color: data.accent }}>{data.title}</span>
        <span>Built by Ravinarayana U  •  github.com/Raviu123</span>
      </div>
    </LaunchStage>
  );
}
