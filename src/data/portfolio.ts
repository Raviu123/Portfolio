import * as THREE from "three";
import { getRoadFrame, STOP_T_VALUES } from "@/lib/cityPath";

export type StopId =
  | "hero"
  | "about"
  | "skills"
  | "project-1"
  | "project-2"
  | "project-3"
  | "experience"
  | "contact";

export interface DiagramNode {
  label: string;
  sublabel?: string;
}

export interface CaseStudySlide {
  id: "problem" | "solution" | "tech" | "flow";
  stepLabel: string;
  title: string;
  summary: string;
  bullets: string[];
  diagramType: "problem" | "architecture" | "stack" | "flow";
  nodes: DiagramNode[];
}

export interface ProjectItem {
  id: string;
  title: string;
  hallName: string;
  promoVideo: string;
  districtTag: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics?: string;
  caseStudy: CaseStudySlide[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  badge: string;
  items: string[];
  color: string;
}

export interface ConferenceBuildingSpec {
  position: [number, number, number];
  rotationY: number;
  sideSign: number;
  inwardDir: [number, number, number];
}

export interface SignboardStop {
  id: StopId;
  index: number;
  t: number;
  districtLabel: string;
  label: string;
  accentColor: string;
  projectIndex?: number;
  boardPosition: [number, number, number];
  boardRotation: [number, number, number];
  cameraPosition: [number, number, number];
  cameraLookAt: [number, number, number];
  boardSize: [number, number];
  conferenceBuilding?: ConferenceBuildingSpec;
}

export const PORTFOLIO_DATA = {
  owner: {
    name: "Ravinarayana U",
    handle: "@Raviu123",
    role: "AI & Full-Stack Software Engineer",
    location: "Mangalore, India",
    phone: "+91 9037152399",
    availability: "MCA Student (2025–2027) • Open to Full-Stack & AI Roles",
    bio: "MCA student and AI-focused software engineer building full-stack AI applications with Python, FastAPI, Next.js, PostgreSQL, and cloud infrastructure. Focused on agentic AI, hybrid RAG, and on-device machine learning. 1st-place winner at CodeSprint 2026.",
    stats: [
      { label: "CodeSprint 2026", value: "1st" },
      { label: "MCA SGPA", value: "8.6" },
    ],
    email: "ravinarayanau2@gmail.com",
    github: "https://github.com/Raviu123",
    linkedin: "https://linkedin.com/in/ravinarayana-u",
    education: {
      degree: "Master of Computer Applications (MCA)",
      school: "St. Aloysius College, AIMIT, Mangalore",
      period: "2025 – 2027",
      grade: "SGPA: 8.6 / 10",
    },
    achievements: [
      "1st Place, CodeSprint 2026 (National Level) — 32-hour hackathon across 45 teams.",
      "Event Head, Inter-College Coding Event — Organized and led a 25-team competition.",
    ],
  },
  skills: [
    {
      category: "Languages",
      badge: "CORE",
      items: ["Python", "C++", "Java", "JavaScript", "TypeScript"],
      color: "#d97706",
    },
    {
      category: "Frontend",
      badge: "UI",
      items: ["Next.js", "React.js", "Redux", "Tailwind CSS"],
      color: "#2563eb",
    },
    {
      category: "Backend & Data",
      badge: "API",
      items: ["FastAPI", "Node.js", "PostgreSQL", "DuckDB", "Supabase", "Redis"],
      color: "#0d9488",
    },
    {
      category: "AI / ML & Cloud",
      badge: "AI",
      items: ["LangGraph", "Hybrid RAG", "llama.cpp", "ONNX", "OpenCV", "GCP / AWS", "Docker"],
      color: "#e11d48",
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "datavizai",
      title: "DataViz AI",
      hallName: "DATAVIZ AI LAB",
      promoVideo: "/videos/datavizai.mp4",
      districtTag: "PROJECT 01 // AGENTIC ANALYTICS",
      tagline: "Autonomous ReAct data analyst & DuckDB SQL analytics platform",
      description:
        "Full-stack AI data intelligence platform built with Next.js 15 and FastAPI. Features an autonomous ReAct chat agent backed by a live read-only DuckDB SQL sandbox that inspects distributions, self-corrects SQL errors, and streams reasoning via SSE—paired with 13 interactive Recharts visualizations and a 6-tier executive multi-agent reporting pipeline.",
      highlights: [
        "Autonomous ReAct SQL agent with self-correction and SSE streaming",
        "Sub-ms DuckDB analytics on CSV, Parquet, Excel & JSON + PostgreSQL/Redis",
        "13 Recharts widget types with 'Ask AI About This Chart' forensic mode",
      ],
      tech: ["Next.js 15", "FastAPI", "DuckDB", "PostgreSQL", "Redis", "Pandas", "Recharts"],
      accent: "#2563eb",
      githubUrl: "https://github.com/Raviu123/datavizAI-v2",
      metrics: "DuckDB OLAP • 13 Chart Types • 6-Tier Agent",
      caseStudy: [
        {
          id: "problem",
          stepLabel: "01  •  THE PROBLEM",
          title: "Turning Raw Spreadsheets Into Answers Takes Hours",
          summary:
            "Teams have mountains of CSV and Excel data, but getting a simple answer means cleaning files, writing tricky SQL, and jumping between three different tools.",
          bullets: [
            "Non-technical teams can't write SQL to ask follow-up questions",
            "Static charts show *what* happened, never *why* it happened",
            "Switching between spreadsheets, BI tools, and docs slows decisions",
          ],
          diagramType: "problem",
          nodes: [
            { label: "Raw Files", sublabel: "CSV, Excel, Parquet" },
            { label: "Manual SQL", sublabel: "Slow & error-prone" },
            { label: "Static Charts", sublabel: "No 'why' behind dips" },
            { label: "Delayed Action", sublabel: "Hours of back-and-forth" },
          ],
        },
        {
          id: "solution",
          stepLabel: "02  •  WHAT WE BUILT",
          title: "An AI Data Analyst Inside Your Dashboard",
          summary:
            "Upload any dataset and chat with an AI analyst that writes its own SQL, fixes its own mistakes, builds 13 types of charts, and explains anomalies in plain English.",
          bullets: [
            "Autonomous ReAct agent tests hypotheses in a safe read-only DuckDB sandbox",
            "Click 'Ask AI About This Chart' on any widget to investigate spikes or drops",
            "6-Tier multi-agent pipeline writes a full executive report automatically",
          ],
          diagramType: "architecture",
          nodes: [
            { label: "Interactive UI", sublabel: "13 Live Recharts" },
            { label: "ReAct AI Agent", sublabel: "Thinks & self-corrects" },
            { label: "DuckDB Engine", sublabel: "Sub-ms SQL sandbox" },
            { label: "Exec Reporter", sublabel: "6-Tier synthesis" },
          ],
        },
        {
          id: "tech",
          stepLabel: "03  •  TECH STACK",
          title: "Built for Speed, Streaming & Scale",
          summary:
            "Combines an instant in-memory analytical engine (DuckDB) with a responsive Next.js 15 interface and persistent PostgreSQL + Redis backend.",
          bullets: [
            "Frontend: Next.js 15, TypeScript, Tailwind CSS, TanStack Query, Recharts",
            "AI & API: FastAPI (Python), Pandas, PyArrow, live SSE thought streaming",
            "Storage: Embedded DuckDB OLAP + PostgreSQL + Redis caching",
          ],
          diagramType: "stack",
          nodes: [
            { label: "Frontend", sublabel: "Next.js 15 • Recharts" },
            { label: "AI Backend", sublabel: "FastAPI • SSE Stream" },
            { label: "OLAP Engine", sublabel: "DuckDB • PyArrow" },
            { label: "Persistence", sublabel: "PostgreSQL • Redis" },
          ],
        },
        {
          id: "flow",
          stepLabel: "04  •  USER FLOW",
          title: "From Raw Upload to Executive Report in 4 Steps",
          summary:
            "No setup or database configuration needed—drop in a file and go from raw rows to boardroom-ready insights in under a minute.",
          bullets: [
            "Drop a CSV, Excel, or Parquet file—schema & stats are profiled instantly",
            "Explore 13 auto-generated charts or ask questions in plain English",
            "Click any anomaly to trigger forensic root-cause analysis & export a report",
          ],
          diagramType: "flow",
          nodes: [
            { label: "Upload File", sublabel: "CSV / Excel / Parquet" },
            { label: "Auto Dashboard", sublabel: "13 charts in seconds" },
            { label: "Ask in English", sublabel: "AI writes & runs SQL" },
            { label: "Get Report", sublabel: "Root causes & summary" },
          ],
        },
      ],
    },
    {
      id: "offline-doc-ai",
      title: "OfflineDocAI",
      hallName: "OFFLINEDOC STUDIO",
      promoVideo: "/videos/offlinedocai.mp4",
      districtTag: "PROJECT 02 // ON-DEVICE ANDROID RAG",
      tagline: "100% offline, privacy-first on-device RAG system for Android",
      description:
        "Zero-cloud Android RAG application written in Kotlin and C++17 JNI. Integrates Microsoft ONNX Runtime (MiniLM / BGE 384-d local embeddings) with llama.cpp (ARM NEON SIMD) to run quantized 0.5B–1.5B GGUF SLMs on-device. Features PDF/DOCX/TXT extraction, token-measured chunking, Room vector storage, hybrid dense + Okapi BM25 retrieval (RRF), intent routing, and closed-world [Source N, Page P] citations.",
      highlights: [
        "Custom C++17 JNI bridge to llama.cpp (ARM NEON SIMD) for 0.5B–1.5B SLMs",
        "ONNX Runtime local 384-d embeddings + Room DB vector/BM25 storage",
        "Hybrid RRF retrieval, intent routing & token-budgeted grounded citations",
      ],
      tech: ["Kotlin", "C++17 JNI", "llama.cpp", "ONNX Runtime", "Room DB", "Hybrid RAG"],
      accent: "#0d9488",
      githubUrl: "https://github.com/Raviu123/AndroidEdgeRagApp",
      metrics: "100% Offline • ONNX + BM25 RRF • 0.5B–1.5B SLMs",
      caseStudy: [
        {
          id: "problem",
          stepLabel: "01  •  THE PROBLEM",
          title: "Cloud AI Can't Touch Private Documents Offline",
          summary:
            "Legal, medical, and personal files are too sensitive to upload to cloud AI—and when you're offline or on a plane, cloud assistants stop working completely.",
          bullets: [
            "Sending confidential PDFs to external servers creates privacy risks",
            "No internet connection means zero access to cloud AI tools",
            "Tiny phone models often hallucinate if they aren't strictly grounded",
          ],
          diagramType: "problem",
          nodes: [
            { label: "Private Docs", sublabel: "Legal / Medical / Work" },
            { label: "Cloud Risk", sublabel: "Data leaves device" },
            { label: "No Internet", sublabel: "Cloud AI fails" },
            { label: "Trust Gap", sublabel: "Need cited answers" },
          ],
        },
        {
          id: "solution",
          stepLabel: "02  •  WHAT WE BUILT",
          title: "100% Offline AI Document Assistant on Android",
          summary:
            "Everything—reading PDFs, indexing meaning, searching passages, and generating cited answers—runs locally on your phone's processor with zero internet.",
          bullets: [
            "Runs 0.5B–1.5B language models directly on-device via llama.cpp (ARM NEON)",
            "Combines meaning search (ONNX) + keyword search (BM25) for accuracy",
            "Every answer includes exact [Source N, Page P] citations—or says 'Not found'",
          ],
          diagramType: "architecture",
          nodes: [
            { label: "Doc Parser", sublabel: "PDF, DOCX & TXT" },
            { label: "ONNX Search", sublabel: "384-d local vectors" },
            { label: "Hybrid Ranker", sublabel: "Vector + BM25 RRF" },
            { label: "On-Device LLM", sublabel: "Cited local reply" },
          ],
        },
        {
          id: "tech",
          stepLabel: "03  •  TECH STACK",
          title: "Native Android + C++17 Pocket AI Engine",
          summary:
            "Built from the ground up in Kotlin and C++17 to squeeze desktop-grade document search and LLM inference into mobile memory limits.",
          bullets: [
            "Android App: Kotlin, Room DB (local storage), PDFBox & Apache POI",
            "Embeddings: Microsoft ONNX Runtime (MiniLM / BGE) + WordPiece",
            "LLM Engine: Custom C++17 JNI bridge to llama.cpp with ARM NEON SIMD",
          ],
          diagramType: "stack",
          nodes: [
            { label: "Kotlin + Room", sublabel: "App & Local DB" },
            { label: "ONNX Runtime", sublabel: "Local Embeddings" },
            { label: "C++17 JNI", sublabel: "Native Speed Bridge" },
            { label: "llama.cpp", sublabel: "GGUF Small Models" },
          ],
        },
        {
          id: "flow",
          stepLabel: "04  •  USER FLOW",
          title: "Import Once, Ask Anything Anywhere",
          summary:
            "Drop a document into your phone library once; ask questions anytime in airplane mode and get fast, page-cited answers.",
          bullets: [
            "Import any PDF, DOCX, or TXT—text is chunked & indexed locally",
            "Ask a question—smart router picks page lookup, summary, or search",
            "Relevance gate blocks guesses; model streams a grounded, cited answer",
          ],
          diagramType: "flow",
          nodes: [
            { label: "Import File", sublabel: "PDF / DOCX / TXT" },
            { label: "Local Index", sublabel: "Chunks + ONNX" },
            { label: "Smart Search", sublabel: "Hybrid + Gate" },
            { label: "Cited Answer", sublabel: "[Source N, Page P]" },
          ],
        },
      ],
    },
    {
      id: "ai-interview-prep",
      title: "AI Interview Prep Platform",
      hallName: "INTERVIEW AI HALL",
      promoVideo: "/videos/interviewai.mp4",
      districtTag: "PROJECT 03 // VOICE & APTITUDE AI",
      tagline: "Live Vapi voice mock interviews & server-graded aptitude engine",
      description:
        "Candidate-centric interview preparation platform built with Next.js 15, FastAPI, and Supabase. Supports real-time conversational voice mock interviews via Vapi Web SDK as well as text mode, with LLM-generated JD-tailored questions and rubric-graded feedback reports. Includes a server-verified aptitude playground with per-attempt option permutation and timed 60s/question drills.",
      highlights: [
        "Real-time voice mock interviews (Vapi Web SDK) + text mode with JD tailoring",
        "Server-graded aptitude engine with anti-repeat selection & option permutation",
        "FastAPI + Supabase Auth/DB backend with automated LLM feedback reports",
      ],
      tech: ["Next.js 15", "FastAPI", "Supabase", "Vapi Voice SDK", "OpenAI"],
      accent: "#7c3aed",
      githubUrl: "https://github.com/Raviu123/AiRecruterAgent",
      metrics: "Live Voice + Text • Server-Graded • JD-Aware",
      caseStudy: [
        {
          id: "problem",
          stepLabel: "01  •  THE PROBLEM",
          title: "Job Seekers Lack Realistic Practice & Honest Feedback",
          summary:
            "Reading static flashcards doesn't prepare candidates for real spoken interviews—and online aptitude tests often repeat the same questions or leak answers.",
          bullets: [
            "Generic question banks don't match the actual job you're applying for",
            "Text prep doesn't build confidence for live spoken interviews",
            "Unsecured quizzes let browsers peek at answers and repeat drills",
          ],
          diagramType: "problem",
          nodes: [
            { label: "Generic Prep", sublabel: "Ignores your JD" },
            { label: "Silent Reading", sublabel: "No voice practice" },
            { label: "Weak Quizzes", sublabel: "Repeated & client-side" },
            { label: "No Rubric", sublabel: "Guessing readiness" },
          ],
        },
        {
          id: "solution",
          stepLabel: "02  •  WHAT WE BUILT",
          title: "Live Voice Mock Interviews + Anti-Cheat Aptitude Lab",
          summary:
            "Paste any Job Description to launch a live AI voice interview (via Vapi) with rubric-graded feedback, plus timed 60s/question aptitude drills.",
          bullets: [
            "Tailored technical & behavioral questions generated from your target JD",
            "Real-time voice conversation with an AI interviewer (or text mode)",
            "Server-graded aptitude tests that shuffle options & never repeat recent items",
          ],
          diagramType: "architecture",
          nodes: [
            { label: "Next.js App", sublabel: "Interview & Quiz UI" },
            { label: "Vapi Voice AI", sublabel: "Live spoken interview" },
            { label: "FastAPI Brain", sublabel: "JD Prompts & Grading" },
            { label: "Supabase DB", sublabel: "Auth & Score History" },
          ],
        },
        {
          id: "tech",
          stepLabel: "03  •  TECH STACK",
          title: "Clean Full-Stack Architecture for Voice & Grading",
          summary:
            "Separates a fast Next.js 15 frontend from a Python FastAPI backend so scoring, answer keys, and AI prompts stay secure on the server.",
          bullets: [
            "Frontend: Next.js 15, React 19, Tailwind CSS, Radix UI, Vapi Web SDK",
            "Backend: FastAPI (Python) + OpenRouter / OpenAI LLM evaluation",
            "Auth & Data: Supabase Auth (JWT) + PostgreSQL tables",
          ],
          diagramType: "stack",
          nodes: [
            { label: "Frontend", sublabel: "Next.js 15 • Radix" },
            { label: "Voice SDK", sublabel: "Vapi Real-Time Audio" },
            { label: "Backend API", sublabel: "FastAPI • OpenAI" },
            { label: "Database", sublabel: "Supabase Auth + SQL" },
          ],
        },
        {
          id: "flow",
          stepLabel: "04  •  USER FLOW",
          title: "From Job Description to Interview Readiness",
          summary:
            "Practice a full spoken interview or sharpen speed on timed aptitude papers—and track your strengths and weak spots over time.",
          bullets: [
            "Paste a Job Description—AI generates custom interview questions",
            "Join a live voice call (or text session) and answer naturally",
            "Review rubric feedback & topic-by-topic aptitude scores immediately",
          ],
          diagramType: "flow",
          nodes: [
            { label: "Paste JD", sublabel: "Custom questions" },
            { label: "Voice Call", sublabel: "Live AI interviewer" },
            { label: "Timed Quiz", sublabel: "60s/q server-graded" },
            { label: "Feedback", sublabel: "Rubric & analytics" },
          ],
        },
      ],
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      role: "Software Engineer Intern",
      company: "Aethosdata",
      period: "Sep 2026 – Present",
      location: "Remote",
      highlights: [
        "Engineered an AI-powered, human-in-the-loop ingestion pipeline to transform multi-jurisdictional statutes into a structured, version-controlled, and queryable legal knowledge base.",
        "Automated end-to-end regulatory monitoring by tracking regulator sources, detecting amendments, generating LLM-powered summaries, and delivering citation-backed legal Q&A through a hybrid RAG agent and automated AWS deployments.",
      ],
    },
    {
      role: "Software Engineering Intern",
      company: "BrandVelocity.ai",
      period: "Aug 2025 – Dec 2025",
      location: "Bengaluru",
      highlights: [
        "Built a multi-agent AI pipeline using LangChain and LangGraph, orchestrating specialized agents to research brand websites and external sources and generate structured Brand DNA.",
        "Developed FastAPI backend services and Next.js integrations, implementing database operations and Facebook/Instagram publishing; deployed services on GCP using Cloud Run, Compute Engine, Cloud SQL, and Cloud Storage.",
      ],
    },
  ] satisfies ExperienceItem[],
};

interface StopSpec {
  id: StopId;
  districtLabel: string;
  label: string;
  accentColor: string;
  projectIndex?: number;
  side: "left" | "right";
  boardSize: [number, number];
  height: number;
  camOffsetBack: number;
  camHeight: number;
  camLateral: number;
}

const STOP_SPECS: StopSpec[] = [
  {
    id: "hero",
    districtLabel: "DAWN // 5TH AVENUE",
    label: "Welcome",
    accentColor: "#d97706",
    side: "right",
    boardSize: [5.4, 3.2],
    height: 2.8,
    camOffsetBack: 0.015,
    camHeight: 2.75,
    camLateral: 2.0,
  },
  {
    id: "about",
    districtLabel: "MORNING // SOHO",
    label: "About",
    accentColor: "#2563eb",
    side: "left",
    boardSize: [5.4, 3.3],
    height: 2.8,
    camOffsetBack: 0.015,
    camHeight: 2.75,
    camLateral: -2.0,
  },
  {
    id: "skills",
    districtLabel: "LATE MORNING // MIDTOWN",
    label: "Skills",
    accentColor: "#0d9488",
    side: "right",
    boardSize: [5.6, 3.4],
    height: 2.85,
    camOffsetBack: 0.016,
    camHeight: 2.8,
    camLateral: 2.0,
  },
  {
    id: "project-1",
    districtLabel: "MIDDAY // PROJECT 01",
    label: "DataViz AI",
    accentColor: "#2563eb",
    projectIndex: 0,
    side: "left",
    boardSize: [5.8, 3.5],
    height: 2.9,
    camOffsetBack: 0.016,
    camHeight: 2.85,
    camLateral: -2.0,
  },
  {
    id: "project-2",
    districtLabel: "AFTERNOON // PROJECT 02",
    label: "OfflineDocAI",
    accentColor: "#0d9488",
    projectIndex: 1,
    side: "right",
    boardSize: [5.8, 3.5],
    height: 2.9,
    camOffsetBack: 0.016,
    camHeight: 2.85,
    camLateral: 2.0,
  },
  {
    id: "project-3",
    districtLabel: "GOLDEN HOUR // PROJECT 03",
    label: "Interview AI",
    accentColor: "#7c3aed",
    projectIndex: 2,
    side: "left",
    boardSize: [5.8, 3.5],
    height: 2.9,
    camOffsetBack: 0.016,
    camHeight: 2.85,
    camLateral: -2.0,
  },
  {
    id: "experience",
    districtLabel: "SUNSET // FINANCIAL DIST.",
    label: "Experience",
    accentColor: "#e11d48",
    side: "right",
    boardSize: [5.6, 3.4],
    height: 2.85,
    camOffsetBack: 0.016,
    camHeight: 2.8,
    camLateral: 2.0,
  },
  {
    id: "contact",
    districtLabel: "DUSK // BROOKLYN BRIDGE",
    label: "Contact",
    accentColor: "#ea580c",
    side: "left",
    boardSize: [5.4, 3.2],
    height: 2.8,
    camOffsetBack: 0.015,
    camHeight: 2.75,
    camLateral: -2.0,
  },
];

function computeStops(): SignboardStop[] {
  const up = new THREE.Vector3(0, 1, 0);
  const lookMat = new THREE.Matrix4();
  const euler = new THREE.Euler();

  return STOP_SPECS.map((spec, index) => {
    const t = STOP_T_VALUES[index];
    const frame = getRoadFrame(t);
    const camFrame = getRoadFrame(Math.max(0.01, t - spec.camOffsetBack));

    const lateralOffset = spec.side === "right" ? 5.65 : -5.65;

    const boardPos = frame.point
      .clone()
      .addScaledVector(frame.right, lateralOffset)
      .add(new THREE.Vector3(0, spec.height, 0));

    const camPos = camFrame.point
      .clone()
      .addScaledVector(camFrame.right, spec.camLateral)
      .add(new THREE.Vector3(0, spec.camHeight, 0));

    const faceTarget = camPos.clone().setY(boardPos.y);
    lookMat.lookAt(faceTarget, boardPos, up);
    euler.setFromRotationMatrix(lookMat);

    let conferenceBuilding: ConferenceBuildingSpec | undefined;
    if (spec.projectIndex !== undefined) {
      // Place conference hall on the opposite side of the road so the signboard never blocks the view
      const sideSign = spec.side === "right" ? -1 : 1;
      const inward = frame.right.clone().multiplyScalar(sideSign).normalize();
      const bPos = frame.point.clone().addScaledVector(inward, 15.8);
      const rotationY = Math.atan2(inward.x, inward.z);
      conferenceBuilding = {
        position: [bPos.x, 0, bPos.z],
        rotationY,
        sideSign,
        inwardDir: [inward.x, inward.y, inward.z],
      };
    }

    return {
      id: spec.id,
      index,
      t,
      districtLabel: spec.districtLabel,
      label: spec.label,
      accentColor: spec.accentColor,
      projectIndex: spec.projectIndex,
      boardPosition: [boardPos.x, boardPos.y, boardPos.z],
      boardRotation: [euler.x, euler.y, euler.z],
      cameraPosition: [camPos.x, camPos.y, camPos.z],
      cameraLookAt: [boardPos.x, boardPos.y, boardPos.z],
      boardSize: spec.boardSize,
      conferenceBuilding,
    };
  });
}

export const SIGNBOARD_STOPS: SignboardStop[] = computeStops();
