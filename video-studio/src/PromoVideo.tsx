import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface PromoNode {
  label: string;
  sublabel: string;
  color: string;
  bg: string;
}

export interface ProjectPromoProps {
  id: "datavizai" | "offlinedocai" | "interviewai";
  title: string;
  badge: string;
  tagline: string;
  accent: string;
  problemTitle: string;
  problems: string[];
  bottleneck: string;
  builtTitle: string;
  archNodes: PromoNode[];
  techTitle: string;
  techPillars: { layer: string; items: string[]; color: string; bg: string }[];
  flowTitle: string;
  flowSteps: { step: string; detail: string; color: string }[];
  metrics: string[];
}

const FONT = "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";

function SceneShell({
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
  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: FONT,
        color: "#111827",
        opacity,
        padding: "46px 64px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top accent strip */}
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
      {/* Subtle architectural dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(#d6d3cb 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
          opacity: 0.45,
          pointerEvents: "none",
        }}
      />
      {/* Header */}
      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "2px solid #e5e4de",
          paddingBottom: 16,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: accent,
          }}
        >
          {sectionTag}
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#6b7280",
          }}
        >
          {projectTitle}
        </div>
      </div>
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
}

// Scene 1: Kinetic Promo Intro (0 - 135 frames / 4.5s)
function IntroScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({ frame, fps, config: { damping: 12 } });
  const titleY = interpolate(
    spring({ frame: frame - 8, fps, config: { damping: 14 } }),
    [0, 1],
    [40, 0]
  );
  const titleOpacity = interpolate(frame, [8, 22], [0, 1], {
    extrapolateRight: "clamp",
  });
  const tagOpacity = interpolate(frame, [20, 36], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: FONT,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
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
      {/* Subtle geometric background rings */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          border: `2px solid ${data.accent}22`,
          transform: `scale(${0.8 + badgeScale * 0.25})`,
        }}
      />
      <div
        style={{
          position: "relative",
          textAlign: "center",
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: `${data.accent}15`,
            color: data.accent,
            border: `2px solid ${data.accent}44`,
            padding: "10px 24px",
            borderRadius: 999,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.1em",
            transform: `scale(${badgeScale})`,
            marginBottom: 28,
          }}
        >
          {data.badge}
        </div>
        <h1
          style={{
            fontSize: 78,
            fontWeight: 900,
            color: "#111827",
            margin: 0,
            letterSpacing: "-0.03em",
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
          }}
        >
          {data.title}
        </h1>
        <p
          style={{
            fontSize: 30,
            fontWeight: 500,
            color: "#4b5563",
            marginTop: 22,
            lineHeight: 1.4,
            opacity: tagOpacity,
          }}
        >
          {data.tagline}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginTop: 42,
            opacity: interpolate(frame, [38, 54], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          {data.metrics.map((m) => (
            <div
              key={m}
              style={{
                backgroundColor: "#ffffff",
                border: "1.5px solid #e5e4de",
                borderRadius: 14,
                padding: "12px 22px",
                fontSize: 19,
                fontWeight: 700,
                color: "#1f2937",
              }}
            >
              {m}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}

// Scene 2: The Problem (135 - 315 frames / 6s)
function ProblemScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outScale = spring({
    frame: frame - 50,
    fps,
    config: { damping: 13 },
  });

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="01  •  THE PROBLEM"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 44,
          fontWeight: 800,
          margin: "0 0 32px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.problemTitle}
      </h2>

      <div
        style={{
          display: "flex",
          gap: 36,
          alignItems: "center",
          flex: 1,
        }}
      >
        <div
          style={{
            flex: 1.35,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {data.problems.map((prob, i) => {
            const s = spring({
              frame: frame - i * 14,
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={prob}
                style={{
                  backgroundColor: "#ffffff",
                  border: "2px solid #e5e4de",
                  borderLeft: `8px solid ${data.accent}`,
                  borderRadius: 16,
                  padding: "22px 26px",
                  fontSize: 23,
                  fontWeight: 600,
                  color: "#1f2937",
                  transform: `translateX(${(1 - s) * -50}px)`,
                  opacity: s,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    backgroundColor: `${data.accent}18`,
                    color: data.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                {prob}
              </div>
            );
          })}
        </div>

        {/* Arrow & Bottleneck card */}
        <div
          style={{
            flex: 0.9,
            backgroundColor: "#fef2f2",
            border: "2.5px solid #dc2626",
            borderRadius: 24,
            padding: "36px 32px",
            transform: `scale(${outScale})`,
            opacity: outScale,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: "#dc2626",
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            THE RESULTING GAP
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.25,
            }}
          >
            {data.bottleneck}
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

// Scene 3: What We Built - Animated Architecture (315 - 525 frames / 7s)
function ArchitectureScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulseX = interpolate(frame % 75, [0, 75], [80, 1080]);

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="02  •  WHAT WE BUILT"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 44,
          fontWeight: 800,
          margin: "0 0 36px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.builtTitle}
      </h2>

      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Animated SVG connection line behind cards */}
        <svg
          width="1152"
          height="120"
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            transform: "translateY(-50%)",
            zIndex: 0,
          }}
        >
          <line
            x1="80"
            y1="60"
            x2="1080"
            y2="60"
            stroke="#d6d3cb"
            strokeWidth="5"
            strokeDasharray="10 10"
          />
          <circle cx={pulseX} cy="60" r="10" fill={data.accent} />
        </svg>

        {data.archNodes.map((node, i) => {
          const s = spring({
            frame: frame - i * 12,
            fps,
            config: { damping: 13 },
          });
          return (
            <div
              key={node.label}
              style={{
                position: "relative",
                zIndex: 1,
                flex: 1,
                height: 290,
                backgroundColor: node.bg,
                border: `2.5px solid ${node.color}`,
                borderRadius: 22,
                padding: "26px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transform: `translateY(${(1 - s) * 36}px) scale(${0.92 + s * 0.08})`,
                opacity: s,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  alignSelf: "flex-start",
                  backgroundColor: node.color,
                  color: "#ffffff",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                MODULE 0{i + 1}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 27,
                    fontWeight: 800,
                    color: "#111827",
                    marginBottom: 10,
                  }}
                >
                  {node.label}
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 500,
                    color: "#374151",
                    lineHeight: 1.35,
                  }}
                >
                  {node.sublabel}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
}

// Scene 4: Tech Stack Pillars (525 - 705 frames / 6s)
function TechScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="03  •  TECH STACK"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 44,
          fontWeight: 800,
          margin: "0 0 32px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.techTitle}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          flex: 1,
        }}
      >
        {data.techPillars.map((pillar, i) => {
          const s = spring({
            frame: frame - i * 10,
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={pillar.layer}
              style={{
                backgroundColor: "#ffffff",
                border: "2px solid #e5e4de",
                borderTop: `8px solid ${pillar.color}`,
                borderRadius: 20,
                padding: "26px 22px",
                transform: `translateY(${(1 - s) * 30}px)`,
                opacity: s,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: pillar.color,
                  letterSpacing: "0.05em",
                }}
              >
                {pillar.layer.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {pillar.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      backgroundColor: pillar.bg,
                      border: `1.5px solid ${pillar.color}33`,
                      borderRadius: 12,
                      padding: "12px 14px",
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#111827",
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
    </SceneShell>
  );
}

// Scene 5: User Flow & Promo Outro (705 - 900 frames / 6.5s)
function FlowOutroScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [10, 95], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="04  •  USER FLOW"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 44,
          fontWeight: 800,
          margin: "0 0 36px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.flowTitle}
      </h2>

      {/* Animated Progress Bar */}
      <div
        style={{
          position: "relative",
          height: 8,
          backgroundColor: "#e5e4de",
          borderRadius: 999,
          marginBottom: 34,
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
          gap: 20,
          flex: 1,
        }}
      >
        {data.flowSteps.map((st, i) => {
          const s = spring({
            frame: frame - i * 16,
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={st.step}
              style={{
                backgroundColor: "#ffffff",
                border: `2px solid ${st.color}55`,
                borderRadius: 20,
                padding: "24px 20px",
                transform: `scale(${0.92 + s * 0.08})`,
                opacity: s,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: st.color,
                  color: "#ffffff",
                  fontSize: 20,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                {i + 1}
              </div>
              <div
                style={{
                  fontSize: 23,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 10,
                }}
              >
                {st.step}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: "#4b5563",
                  lineHeight: 1.4,
                }}
              >
                {st.detail}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Promo Signature */}
      <div
        style={{
          marginTop: 22,
          textAlign: "right",
          fontSize: 18,
          fontWeight: 700,
          color: "#6b7280",
          opacity: interpolate(frame, [110, 140], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        Built by Ravinarayana U  •  github.com/Raviu123
      </div>
    </SceneShell>
  );
}

export const ProjectPromoVideo: React.FC<ProjectPromoProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fafaf8" }}>
      {/* Ambient promo chord bed + Voiceover Narration + Transition SFX */}
      <Audio src={staticFile("audio/bg_ambient.wav")} volume={0.45} />
      <Sequence from={12}>
        <Audio src={staticFile(`audio/voice_${props.id}.mp3`)} volume={1.0} />
      </Sequence>
      <Sequence from={0}>
        <Audio src={staticFile("audio/chime.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={135}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={315}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={525}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={705}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={840}>
        <Audio src={staticFile("audio/chime.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={0} durationInFrames={135}>
        <IntroScene data={props} />
      </Sequence>
      <Sequence from={135} durationInFrames={180}>
        <ProblemScene data={props} />
      </Sequence>
      <Sequence from={315} durationInFrames={210}>
        <ArchitectureScene data={props} />
      </Sequence>
      <Sequence from={525} durationInFrames={180}>
        <TechScene data={props} />
      </Sequence>
      <Sequence from={705} durationInFrames={195}>
        <FlowOutroScene data={props} />
      </Sequence>
    </AbsoluteFill>
  );
};
