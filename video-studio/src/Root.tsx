import React from "react";
import { Composition } from "remotion";
import { ProjectPromoProps, ProjectPromoVideo } from "./PromoVideo";
import audioMeta from "./audioMeta.json";

const DATAVIZ_PROPS: ProjectPromoProps = {
  id: "datavizai",
  title: "DataViz AI",
  badge: "PROJECT 01  •  AGENTIC DATA ANALYTICS",
  tagline: "Turn raw CSV, Excel & Parquet files into executive insights in seconds.",
  accent: "#2563eb",
  problemTitle: "Why Data Exploration Slows Teams Down",
  problems: [
    "Cleaning spreadsheets & writing SQL takes hours",
    "Static BI charts never explain why metrics dropped",
    "Jumping between tools breaks analytical flow",
  ],
  bottleneck: "Hours lost before getting a single clear answer.",
  builtTitle: "An Autonomous AI Analyst + Live SQL Sandbox",
  archNodes: [
    {
      label: "Interactive UI",
      sublabel: "13 Recharts widgets + Forensic Chart Q&A",
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      label: "ReAct AI Agent",
      sublabel: "Writes SQL, inspects data & self-corrects errors",
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      label: "DuckDB Sandbox",
      sublabel: "Sub-millisecond in-memory OLAP SQL engine",
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      label: "6-Tier Reporter",
      sublabel: "Anomaly scouting & executive synthesis",
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ],
  techTitle: "Modern Analytical Architecture",
  techPillars: [
    {
      layer: "Frontend",
      items: ["Next.js 15", "TypeScript", "Recharts", "TanStack Query"],
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      layer: "AI & API",
      items: ["FastAPI", "ReAct Agent", "SSE Streaming", "6-Tier Pipeline"],
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      layer: "Analytics",
      items: ["DuckDB OLAP", "Pandas", "PyArrow", "Parquet / CSV"],
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      layer: "Storage",
      items: ["PostgreSQL", "Redis Cache", "Async SQL", "S3-Ready"],
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ],
  flowTitle: "From Raw Upload to Executive Report",
  flowSteps: [
    {
      step: "Upload Data",
      detail: "Drop CSV, Excel, JSON, or Parquet files.",
      color: "#2563eb",
    },
    {
      step: "Auto Dashboard",
      detail: "13 interactive charts built automatically.",
      color: "#0d9488",
    },
    {
      step: "Ask in English",
      detail: "ReAct agent runs DuckDB SQL & streams reasoning.",
      color: "#d97706",
    },
    {
      step: "Exec Report",
      detail: "Export root causes & executive summaries.",
      color: "#7c3aed",
    },
  ],
  metrics: ["DuckDB OLAP", "13 Chart Types", "Self-Correcting SQL"],
  scenes: audioMeta.datavizai.scenes,
};

const OFFLINEDOC_PROPS: ProjectPromoProps = {
  id: "offlinedocai",
  title: "OfflineDocAI",
  badge: "PROJECT 02  •  ON-DEVICE ANDROID RAG",
  tagline: "100% offline, privacy-first document AI running natively on Android.",
  accent: "#0d9488",
  problemTitle: "Why Cloud AI Fails Private & Offline Workflows",
  problems: [
    "Legal, medical & work PDFs cannot leave your device",
    "No internet connection breaks cloud AI completely",
    "Small mobile models hallucinate without strict grounding",
  ],
  bottleneck: "Zero privacy and zero access when you need it most.",
  builtTitle: "Full Hybrid RAG Running 100% On-Device",
  archNodes: [
    {
      label: "Doc Parser",
      sublabel: "PDFBox & POI extract + 128-token chunks",
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      label: "ONNX Vectors",
      sublabel: "Local 384-d MiniLM / BGE embeddings",
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      label: "Hybrid RRF",
      sublabel: "Dense Cosine + BM25 + Relevance Gate",
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      label: "llama.cpp JNI",
      sublabel: "0.5B–1.5B GGUF SLMs with [Source N, Page P]",
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ],
  techTitle: "Native Android + C++17 Inference Stack",
  techPillars: [
    {
      layer: "Android App",
      items: ["Kotlin", "Room DB", "PDFBox-Android", "Apache POI"],
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      layer: "Embeddings",
      items: ["ONNX Runtime", "MiniLM / BGE", "384-d Vectors", "WordPiece"],
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      layer: "Retrieval",
      items: ["Okapi BM25", "Hybrid RRF", "Intent Router", "Relevance Gate"],
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      layer: "LLM Runtime",
      items: ["C++17 JNI", "llama.cpp", "ARM NEON", "GGUF SLMs"],
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
  ],
  flowTitle: "Import Once, Ask Anything Offline",
  flowSteps: [
    {
      step: "Import Doc",
      detail: "Add PDF, DOCX, or TXT to private storage.",
      color: "#0d9488",
    },
    {
      step: "Local Index",
      detail: "Chunked & embedded on-device into Room DB.",
      color: "#2563eb",
    },
    {
      step: "Hybrid Search",
      detail: "Intent router + RRF finds exact passages.",
      color: "#d97706",
    },
    {
      step: "Cited Reply",
      detail: "Streams grounded answer with page citations.",
      color: "#7c3aed",
    },
  ],
  metrics: ["100% Offline", "ONNX + BM25 RRF", "C++17 JNI"],
  scenes: audioMeta.offlinedocai.scenes,
};

const INTERVIEW_PROPS: ProjectPromoProps = {
  id: "interviewai",
  title: "AI Interview Prep Platform",
  badge: "PROJECT 03  •  VOICE & APTITUDE AI",
  tagline: "Live Vapi voice mock interviews & server-graded aptitude practice.",
  accent: "#7c3aed",
  problemTitle: "Why Traditional Interview Prep Falls Short",
  problems: [
    "Generic question lists ignore your target Job Description",
    "Silent flashcards don't build live spoken confidence",
    "Client-side quizzes repeat items & leak answer keys",
  ],
  bottleneck: "Candidates walk into real interviews under-prepared.",
  builtTitle: "JD-Tailored Voice Interviews + Anti-Cheat Aptitude",
  archNodes: [
    {
      label: "Next.js 15 UI",
      sublabel: "Mock interview studio & 60s/q quiz runner",
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
    {
      label: "Vapi Voice AI",
      sublabel: "Real-time spoken interview + live transcript",
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      label: "FastAPI Engine",
      sublabel: "JD question generation & server grading",
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      label: "Supabase DB",
      sublabel: "Auth, attempt history & rubric analytics",
      color: "#d97706",
      bg: "#fffbeb",
    },
  ],
  techTitle: "Full-Stack Voice & Assessment Architecture",
  techPillars: [
    {
      layer: "Frontend",
      items: ["Next.js 15", "React 19", "Tailwind CSS", "Radix UI"],
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
    {
      layer: "Voice & AI",
      items: ["Vapi Web SDK", "OpenAI API", "OpenRouter", "Rubric Grader"],
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      layer: "Backend",
      items: ["FastAPI", "Python", "Anti-Repeat", "Option Shuffle"],
      color: "#0d9488",
      bg: "#f0fdfa",
    },
    {
      layer: "Data & Auth",
      items: ["Supabase Auth", "PostgreSQL", "JWT Verify", "Readiness Stats"],
      color: "#d97706",
      bg: "#fffbeb",
    },
  ],
  flowTitle: "From Job Description to Interview Readiness",
  flowSteps: [
    {
      step: "Paste JD",
      detail: "AI crafts custom technical & behavioral questions.",
      color: "#7c3aed",
    },
    {
      step: "Live Voice",
      detail: "Speak naturally with Vapi AI (or use text mode).",
      color: "#2563eb",
    },
    {
      step: "Timed Quiz",
      detail: "60s/question server-graded aptitude drills.",
      color: "#0d9488",
    },
    {
      step: "Score Report",
      detail: "Get rubric feedback & topic-level analytics.",
      color: "#d97706",
    },
  ],
  metrics: ["Live Voice + Text", "Server-Graded", "JD-Tailored"],
  scenes: audioMeta.interviewai.scenes,
};

export const RemotionRoot: React.FC = () => {
  const PromoComponent = ProjectPromoVideo as unknown as React.FC<
    Record<string, unknown>
  >;
  return (
    <>
      <Composition
        id="DataVizAI"
        component={PromoComponent}
        durationInFrames={audioMeta.datavizai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={DATAVIZ_PROPS as unknown as Record<string, unknown>}
      />
      <Composition
        id="OfflineDocAI"
        component={PromoComponent}
        durationInFrames={audioMeta.offlinedocai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={OFFLINEDOC_PROPS as unknown as Record<string, unknown>}
      />
      <Composition
        id="InterviewAI"
        component={PromoComponent}
        durationInFrames={audioMeta.interviewai.totalFrames}
        fps={30}
        width={1280}
        height={720}
        defaultProps={INTERVIEW_PROPS as unknown as Record<string, unknown>}
      />
    </>
  );
};
