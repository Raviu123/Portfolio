import React from "react";
import { Composition } from "remotion";
import { LaunchConfig } from "./shared/LaunchChrome";
import { ProjectLaunchVideo } from "./LaunchVideo";
import audioMeta from "./audioMeta.json";

const DATAVIZ_CONFIG: LaunchConfig = {
  id: "datavizai",
  title: "DataViz AI",
  badge: "LAUNCHING  •  AUTONOMOUS DATA ANALYST",
  hookLine: "Stop wrestling spreadsheets.",
  tagline: "Turn raw CSV, Excel & Parquet files into executive insights in milliseconds.",
  accent: "#2563eb",
  accentSoft: "#eff6ff",
  metrics: ["DuckDB 0.8ms OLAP", "13 Recharts Widgets", "6-Tier AI Agent"],
  stackTitle: "Modern Analytical Architecture",
  stackPillars: [
    { layer: "Frontend", items: ["Next.js 15", "TypeScript", "Recharts", "TanStack Query"], color: "#2563eb", bg: "#eff6ff" },
    { layer: "AI & API", items: ["FastAPI", "ReAct Agent", "SSE Streaming", "6-Tier Pipeline"], color: "#0d9488", bg: "#f0fdfa" },
    { layer: "Analytics", items: ["DuckDB OLAP", "Pandas", "PyArrow", "Parquet / CSV"], color: "#d97706", bg: "#fffbeb" },
    { layer: "Storage", items: ["PostgreSQL", "Redis Cache", "Async SQL", "S3-Ready"], color: "#7c3aed", bg: "#f5f3ff" },
  ],
  outroTitle: "From Raw Upload to Executive Decisions",
  flowSteps: [
    { step: "Upload Data", detail: "Drop CSV, Excel, JSON, or Parquet.", color: "#2563eb" },
    { step: "Auto Dashboard", detail: "13 interactive charts built instantly.", color: "#0d9488" },
    { step: "Ask in English", detail: "ReAct agent writes & fixes DuckDB SQL.", color: "#d97706" },
    { step: "Exec Report", detail: "Forensic root causes ready to share.", color: "#7c3aed" },
  ],
  scenes: audioMeta.datavizai.scenes,
  transitionFrames: audioMeta.datavizai.transitionFrames,
};

const OFFLINEDOC_CONFIG: LaunchConfig = {
  id: "offlinedocai",
  title: "OfflineDocAI",
  badge: "LAUNCHING  •  100% ON-DEVICE ANDROID RAG",
  hookLine: "Your private documents don’t belong in the cloud.",
  tagline: "Zero-cloud document AI with verified page citations—even in airplane mode.",
  accent: "#0d9488",
  accentSoft: "#f0fdfa",
  metrics: ["100% Offline", "ONNX + BM25 RRF", "C++17 JNI"],
  stackTitle: "Native Android + C++17 Inference Stack",
  stackPillars: [
    { layer: "Android App", items: ["Kotlin", "Room DB", "PDFBox-Android", "Apache POI"], color: "#0d9488", bg: "#f0fdfa" },
    { layer: "Embeddings", items: ["ONNX Runtime", "MiniLM / BGE", "384-d Vectors", "WordPiece"], color: "#2563eb", bg: "#eff6ff" },
    { layer: "Retrieval", items: ["Okapi BM25", "Hybrid RRF", "Intent Router", "Relevance Gate"], color: "#d97706", bg: "#fffbeb" },
    { layer: "LLM Runtime", items: ["C++17 JNI", "llama.cpp", "ARM NEON", "GGUF SLMs"], color: "#7c3aed", bg: "#f5f3ff" },
  ],
  outroTitle: "Import Once. Ask Anything Anywhere.",
  flowSteps: [
    { step: "Import Doc", detail: "Add PDF, DOCX, or TXT privately.", color: "#0d9488" },
    { step: "Local Index", detail: "Chunked & embedded into Room DB.", color: "#2563eb" },
    { step: "Hybrid Search", detail: "Vector + BM25 RRF finds passages.", color: "#d97706" },
    { step: "Cited Reply", detail: "Grounded [Source N, Page P] output.", color: "#7c3aed" },
  ],
  scenes: audioMeta.offlinedocai.scenes,
  transitionFrames: audioMeta.offlinedocai.transitionFrames,
};

const INTERVIEW_CONFIG: LaunchConfig = {
  id: "interviewai",
  title: "AI Interview Prep Platform",
  badge: "LAUNCHING  •  VOICE & APTITUDE AI",
  hookLine: "Reading flashcards won’t pass a live interview.",
  tagline: "JD-tailored Vapi voice mock interviews & server-graded aptitude drills.",
  accent: "#7c3aed",
  accentSoft: "#f5f3ff",
  metrics: ["Live Vapi Voice", "Server-Graded", "JD-Tailored"],
  stackTitle: "Full-Stack Voice & Assessment Architecture",
  stackPillars: [
    { layer: "Frontend", items: ["Next.js 15", "React 19", "Tailwind CSS", "Radix UI"], color: "#7c3aed", bg: "#f5f3ff" },
    { layer: "Voice & AI", items: ["Vapi Web SDK", "OpenAI API", "OpenRouter", "Rubric Grader"], color: "#2563eb", bg: "#eff6ff" },
    { layer: "Backend", items: ["FastAPI", "Python", "Anti-Repeat", "Option Shuffle"], color: "#0d9488", bg: "#f0fdfa" },
    { layer: "Data & Auth", items: ["Supabase Auth", "PostgreSQL", "JWT Verify", "Readiness Stats"], color: "#d97706", bg: "#fffbeb" },
  ],
  outroTitle: "Walk Into Every Interview Prepared",
  flowSteps: [
    { step: "Paste JD", detail: "AI crafts custom interview questions.", color: "#7c3aed" },
    { step: "Live Voice", detail: "Practice out loud with Vapi AI.", color: "#2563eb" },
    { step: "Timed Quiz", detail: "60s/q server-graded aptitude drills.", color: "#0d9488" },
    { step: "Score Report", detail: "Rubric feedback & readiness stats.", color: "#d97706" },
  ],
  scenes: audioMeta.interviewai.scenes,
  transitionFrames: audioMeta.interviewai.transitionFrames,
};

export const RemotionRoot: React.FC = () => {
  const LaunchComponent = ProjectLaunchVideo as unknown as React.FC<
    Record<string, unknown>
  >;
  return (
    <>
      <Composition
        id="DataVizAI"
        component={LaunchComponent}
        durationInFrames={audioMeta.datavizai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={DATAVIZ_CONFIG as unknown as Record<string, unknown>}
      />
      <Composition
        id="OfflineDocAI"
        component={LaunchComponent}
        durationInFrames={audioMeta.offlinedocai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={OFFLINEDOC_CONFIG as unknown as Record<string, unknown>}
      />
      <Composition
        id="InterviewAI"
        component={LaunchComponent}
        durationInFrames={audioMeta.interviewai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={INTERVIEW_CONFIG as unknown as Record<string, unknown>}
      />
    </>
  );
};
