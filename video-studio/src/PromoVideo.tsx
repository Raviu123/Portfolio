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

export interface SceneTiming {
  key: string;
  file: string;
  startFrame: number;
  durationFrames: number;
  voiceSec: number;
}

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
  scenes: SceneTiming[];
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
  const { durationInFrames } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Subtle continuous camera push-in so nothing feels static
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.028]);
  const orbX = interpolate(frame, [0, durationInFrames], [-40, 40]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: FONT,
        color: "#111827",
        opacity: enterOpacity * exitOpacity,
        overflow: "hidden",
      }}
    >
      {/* Drifting soft ambient color orb (non-neon pastel wash) */}
      <div
        style={{
          position: "absolute",
          right: -120 + orbX,
          top: -140,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}14 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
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
          padding: "42px 64px",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${camScale})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #e5e4de",
            paddingBottom: 14,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: accent,
            }}
          >
            {sectionTag}
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#6b7280" }}>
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

// Scene 1: Dynamic Kinetic Promo Intro
function IntroScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOp = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const badgeS = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const titleS = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const tagS = spring({ frame: frame - 24, fps, config: { damping: 14 } });
  const ringRot = interpolate(frame, [0, durationInFrames], [0, 35]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fafaf8",
        fontFamily: FONT,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        opacity: exitOp,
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
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          borderRadius: "38%",
          border: `2px dashed ${data.accent}28`,
          transform: `rotate(${ringRot}deg) scale(${0.85 + badgeS * 0.18})`,
        }}
      />
      <div style={{ position: "relative", textAlign: "center", maxWidth: 960 }}>
        <div
          style={{
            display: "inline-block",
            backgroundColor: `${data.accent}15`,
            color: data.accent,
            border: `2px solid ${data.accent}44`,
            padding: "10px 24px",
            borderRadius: 999,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.1em",
            transform: `scale(${badgeS})`,
            marginBottom: 24,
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
            transform: `translateY(${(1 - titleS) * 34}px)`,
            opacity: titleS,
          }}
        >
          {data.title}
        </h1>
        <p
          style={{
            fontSize: 29,
            fontWeight: 500,
            color: "#4b5563",
            marginTop: 20,
            lineHeight: 1.4,
            transform: `translateY(${(1 - tagS) * 20}px)`,
            opacity: tagS,
          }}
        >
          {data.tagline}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginTop: 40,
          }}
        >
          {data.metrics.map((m, i) => {
            const ms = spring({
              frame: frame - (36 + i * 8),
              fps,
              config: { damping: 14 },
            });
            return (
              <div
                key={m}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #e5e4de",
                  borderRadius: 14,
                  padding: "12px 22px",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#1f2937",
                  transform: `translateY(${(1 - ms) * 18}px)`,
                  opacity: ms,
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

// Scene 2: The Problem (synced pacing across durationInFrames)
function ProblemScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardInterval = Math.floor(durationInFrames * 0.22);
  const outStart = Math.floor(durationInFrames * 0.68);
  const outScale = spring({
    frame: frame - outStart,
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
          fontSize: 42,
          fontWeight: 800,
          margin: "0 0 28px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.problemTitle}
      </h2>

      <div style={{ display: "flex", gap: 36, alignItems: "center", flex: 1 }}>
        <div
          style={{
            flex: 1.35,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {data.problems.map((prob, i) => {
            const s = spring({
              frame: frame - (8 + i * cardInterval),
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
                  padding: "20px 24px",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#1f2937",
                  transform: `translateX(${(1 - s) * -45}px)`,
                  opacity: s,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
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
                    fontSize: 17,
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

        <div
          style={{
            flex: 0.9,
            backgroundColor: "#fef2f2",
            border: "2.5px solid #dc2626",
            borderRadius: 24,
            padding: "34px 30px",
            transform: `scale(${0.9 + outScale * 0.1})`,
            opacity: outScale,
          }}
        >
          <div
            style={{
              fontSize: 15,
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
              fontSize: 30,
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

// Live Interactive UI Mockup inside Scene 3 (makes each project feel tangible!)
function LiveProductMockup({ id, accent }: { id: ProjectPromoProps["id"]; accent: string }) {
  const frame = useCurrentFrame();

  if (id === "datavizai") {
    const sqlText = "SELECT region, SUM(revenue) FROM sales GROUP BY 1 ORDER BY 2 DESC;";
    const typedChars = Math.min(sqlText.length, Math.floor(frame * 0.75));
    const bars = [0.42, 0.78, 0.56, 0.94, 0.65, 0.85];
    return (
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "2px solid #e5e4de",
          borderRadius: 20,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          height: "100%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: accent }}>LIVE DUCKDB SANDBOX</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#0d9488", backgroundColor: "#f0fdfa", padding: "4px 10px", borderRadius: 999 }}>
            0.8ms OLAP
          </span>
        </div>
        <div
          style={{
            backgroundColor: "#f3f4f6",
            borderRadius: 10,
            padding: "10px 14px",
            fontFamily: "monospace",
            fontSize: 14,
            color: "#111827",
            minHeight: 42,
          }}
        >
          {sqlText.slice(0, typedChars)}
          <span style={{ opacity: frame % 20 < 10 ? 1 : 0 }}>|</span>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 12, paddingTop: 10 }}>
          {bars.map((h, i) => {
            const grow = interpolate(frame, [20 + i * 8, 55 + i * 8], [0.05, h], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${grow * 100}%`,
                  backgroundColor: i === 3 ? accent : `${accent}55`,
                  borderRadius: "8px 8px 0 0",
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (id === "offlinedocai") {
    const answer = "Leave Policy: Full-time staff receive 20 paid days/yr [Source 1, Page 4].";
    const chars = Math.min(answer.length, Math.floor(Math.max(0, frame - 45) * 0.65));
    return (
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "2px solid #e5e4de",
          borderRadius: 24,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          height: "100%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: accent }}>ANDROID ON-DEVICE RAG</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#0f766e", backgroundColor: "#f0fdfa", padding: "4px 10px", borderRadius: 999 }}>
            AIRPLANE MODE
          </span>
        </div>
        <div style={{ backgroundColor: "#f3f4f6", borderRadius: 12, padding: "10px 14px", fontSize: 15, fontWeight: 600 }}>
          “How many paid leave days per year?”
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["ONNX 384-d", "BM25 RRF", "llama.cpp"].map((tag, i) => (
            <div
              key={tag}
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: 13,
                fontWeight: 700,
                padding: "6px 8px",
                borderRadius: 8,
                backgroundColor: frame > 20 + i * 12 ? "#f0fdfa" : "#f3f4f6",
                color: frame > 20 + i * 12 ? "#0f766e" : "#6b7280",
                border: frame > 20 + i * 12 ? "1.5px solid #0d9488" : "1.5px solid #e5e7eb",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: "#f0fdfa",
            border: "1.5px solid #99f6e4",
            borderRadius: 12,
            padding: 14,
            fontSize: 15,
            fontWeight: 600,
            color: "#134e4a",
            lineHeight: 1.4,
          }}
        >
          {answer.slice(0, chars)}
        </div>
      </div>
    );
  }

  // Interview AI: Live Voice Waveform + Aptitude Timer
  const bars = Array.from({ length: 16 }, (_, i) => i);
  const secsLeft = Math.max(12, 60 - Math.floor(frame / 10));
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "2px solid #e5e4de",
        borderRadius: 20,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        height: "100%",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: accent }}>LIVE VAPI VOICE SESSION</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#6d28d9", backgroundColor: "#f5f3ff", padding: "4px 10px", borderRadius: 999 }}>
          {secsLeft}s TIMER
        </span>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: "#f5f3ff",
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 7,
          padding: "0 20px",
        }}
      >
        {bars.map((i) => {
          const h = 18 + Math.abs(Math.sin(frame * 0.18 + i * 0.65)) * 58;
          return (
            <div
              key={i}
              style={{
                width: 8,
                height: h,
                borderRadius: 999,
                backgroundColor: accent,
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700, color: "#374151" }}>
        <span>JD-Tailored Questions</span>
        <span style={{ color: "#0d9488" }}>Server-Graded Rubric ✓</span>
      </div>
    </div>
  );
}

// Scene 3: What We Built (Architecture Flow + Live UI Mockup side-by-side)
function ArchitectureScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const stepInterval = Math.floor(durationInFrames * 0.18);

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="02  •  WHAT WE BUILT"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 40,
          fontWeight: 800,
          margin: "0 0 24px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.builtTitle}
      </h2>

      <div style={{ display: "flex", gap: 28, flex: 1, alignItems: "stretch" }}>
        <div
          style={{
            flex: 1.15,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {data.archNodes.map((node, i) => {
            const s = spring({
              frame: frame - (6 + i * stepInterval),
              fps,
              config: { damping: 13 },
            });
            return (
              <div
                key={node.label}
                style={{
                  backgroundColor: node.bg,
                  border: `2px solid ${node.color}`,
                  borderRadius: 18,
                  padding: "18px 18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `scale(${0.92 + s * 0.08})`,
                  opacity: s,
                }}
              >
                <div
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: node.color,
                    color: "#ffffff",
                    padding: "4px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                >
                  0{i + 1}
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 4 }}>
                    {node.label}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: "#374151", lineHeight: 1.3 }}>
                    {node.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ flex: 0.95 }}>
          <LiveProductMockup id={data.id} accent={data.accent} />
        </div>
      </div>
    </SceneShell>
  );
}

// Scene 4: Tech Stack Pillars
function TechScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const colInterval = Math.floor(durationInFrames * 0.16);

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="03  •  TECH STACK"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 42,
          fontWeight: 800,
          margin: "0 0 28px 0",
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
            frame: frame - (6 + i * colInterval),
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
                padding: "24px 20px",
                transform: `translateY(${(1 - s) * 28}px)`,
                opacity: s,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontSize: 16,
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
                      padding: "11px 14px",
                      fontSize: 19,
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

// Scene 5: User Flow & Promo Outro
function FlowOutroScene({ data }: { data: ProjectPromoProps }) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const lineProgress = interpolate(
    frame,
    [8, Math.floor(durationInFrames * 0.72)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const stepInterval = Math.floor(durationInFrames * 0.16);

  return (
    <SceneShell
      accent={data.accent}
      sectionTag="04  •  USER FLOW"
      projectTitle={data.title}
    >
      <h2
        style={{
          fontSize: 42,
          fontWeight: 800,
          margin: "0 0 30px 0",
          letterSpacing: "-0.02em",
        }}
      >
        {data.flowTitle}
      </h2>

      <div
        style={{
          position: "relative",
          height: 8,
          backgroundColor: "#e5e4de",
          borderRadius: 999,
          marginBottom: 30,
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
            frame: frame - (6 + i * stepInterval),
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
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  backgroundColor: st.color,
                  color: "#ffffff",
                  fontSize: 19,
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
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 8,
                }}
              >
                {st.step}
              </div>
              <div
                style={{
                  fontSize: 17,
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

      <div
        style={{
          marginTop: 18,
          textAlign: "right",
          fontSize: 17,
          fontWeight: 700,
          color: "#6b7280",
          opacity: interpolate(
            frame,
            [Math.floor(durationInFrames * 0.65), Math.floor(durationInFrames * 0.85)],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          ),
        }}
      >
        Built by Ravinarayana U  •  github.com/Raviu123
      </div>
    </SceneShell>
  );
}

export const ProjectPromoVideo: React.FC<ProjectPromoProps> = (props) => {
  const [s0, s1, s2, s3, s4] = props.scenes;
  const totalFrames = props.scenes.reduce((acc, s) => acc + s.durationFrames, 0);

  return (
    <AbsoluteFill style={{ backgroundColor: "#fafaf8" }}>
      {/* Ambient background chord bed covering full exact duration */}
      <Audio src={staticFile("audio/bg_ambient.wav")} volume={0.42} />

      {/* Exact per-scene voiceover & SFX synced to each Sequence */}
      {props.scenes.map((sc, idx) => (
        <React.Fragment key={sc.key}>
          <Sequence from={sc.startFrame + 6} durationInFrames={sc.durationFrames}>
            <Audio src={staticFile(sc.file)} volume={1.0} />
          </Sequence>
          <Sequence from={sc.startFrame} durationInFrames={30}>
            <Audio
              src={staticFile(idx === 0 ? "audio/chime.wav" : "audio/whoosh.wav")}
              volume={0.48}
            />
          </Sequence>
        </React.Fragment>
      ))}
      <Sequence from={Math.max(0, totalFrames - 36)} durationInFrames={36}>
        <Audio src={staticFile("audio/chime.wav")} volume={0.45} />
      </Sequence>

      <Sequence from={s0.startFrame} durationInFrames={s0.durationFrames}>
        <IntroScene data={props} />
      </Sequence>
      <Sequence from={s1.startFrame} durationInFrames={s1.durationFrames}>
        <ProblemScene data={props} />
      </Sequence>
      <Sequence from={s2.startFrame} durationInFrames={s2.durationFrames}>
        <ArchitectureScene data={props} />
      </Sequence>
      <Sequence from={s3.startFrame} durationInFrames={s3.durationFrames}>
        <TechScene data={props} />
      </Sequence>
      <Sequence from={s4.startFrame} durationInFrames={s4.durationFrames}>
        <FlowOutroScene data={props} />
      </Sequence>
    </AbsoluteFill>
  );
};
