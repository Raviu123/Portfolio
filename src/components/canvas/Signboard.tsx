"use client";

import { useMemo } from "react";
import { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import {
  PORTFOLIO_DATA,
  SIGNBOARD_STOPS,
  SignboardStop,
} from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 6
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + " ";
      currentY += lineHeight;
      lineCount++;
      if (lineCount >= maxLines) return currentY;
    } else {
      line = testLine;
    }
  }
  if (line.trim() && lineCount < maxLines) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function createSignboardTexture(stop: SignboardStop): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Clean architectural matte ivory/stone signage surface
    ctx.fillStyle = "#f5f4f0";
    ctx.fillRect(0, 0, 1024, 600);

    // Subtle top accent bar
    ctx.fillStyle = stop.accentColor;
    ctx.fillRect(0, 0, 1024, 10);

    // Clean top metadata row
    ctx.fillStyle = "#52525b";
    ctx.font = "600 19px system-ui, -apple-system, sans-serif";
    ctx.fillText(`0${stop.index + 1}  —  ${stop.districtLabel}`, 56, 58);

    // Crisp 1px hairline divider
    ctx.fillStyle = "#d4d4d8";
    ctx.fillRect(56, 78, 912, 2);

    if (stop.id === "hero") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 66px system-ui, -apple-system, sans-serif";
      ctx.fillText(PORTFOLIO_DATA.owner.name, 56, 184);

      ctx.fillStyle = stop.accentColor;
      ctx.font = "600 29px system-ui, -apple-system, sans-serif";
      ctx.fillText(PORTFOLIO_DATA.owner.role, 56, 236);

      ctx.fillStyle = "#3f3f46";
      ctx.font = "400 24px system-ui, -apple-system, sans-serif";
      wrapText(
        ctx,
        "Agentic AI, Hybrid RAG & On-Device ML Engineer. Scroll or swipe to cruise 5th Avenue from dawn to dusk.",
        56,
        304,
        880,
        36
      );

      ctx.fillStyle = "#111318";
      ctx.fillRect(56, 466, 300, 56);
      ctx.fillStyle = "#f5f4f0";
      ctx.font = "600 20px system-ui, -apple-system, sans-serif";
      ctx.fillText("SCROLL TO EXPLORE  ↓", 84, 502);
    } else if (stop.id === "about") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 42px system-ui, -apple-system, sans-serif";
      ctx.fillText("About Me", 56, 144);

      ctx.fillStyle = "#3f3f46";
      ctx.font = "400 24px system-ui, -apple-system, sans-serif";
      wrapText(ctx, PORTFOLIO_DATA.owner.bio, 56, 198, 900, 36, 5);

      PORTFOLIO_DATA.owner.stats.forEach((st, idx) => {
        const bx = 56 + idx * 308;
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(bx, 412, 284, 120);
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(bx, 412, 284, 5);

        ctx.fillStyle = "#111318";
        ctx.font = "800 42px system-ui, -apple-system, sans-serif";
        ctx.fillText(st.value, bx + 24, 470);

        ctx.fillStyle = "#52525b";
        ctx.font = "500 19px system-ui, -apple-system, sans-serif";
        ctx.fillText(st.label, bx + 24, 506);
      });
    } else if (stop.id === "skills") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 42px system-ui, -apple-system, sans-serif";
      ctx.fillText("Technical Skills", 56, 144);

      PORTFOLIO_DATA.skills.forEach((group, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 56 + col * 468;
        const by = 182 + row * 178;

        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(bx, by, 444, 154);
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(bx, by, 6, 154);

        ctx.fillStyle = "#111318";
        ctx.font = "700 23px system-ui, -apple-system, sans-serif";
        ctx.fillText(group.category, bx + 24, by + 40);

        ctx.fillStyle = "#3f3f46";
        ctx.font = "400 20px system-ui, -apple-system, sans-serif";
        wrapText(ctx, group.items.join("  •  "), bx + 24, by + 80, 396, 30, 3);
      });
    } else if (stop.projectIndex !== undefined) {
      const proj = PORTFOLIO_DATA.projects[stop.projectIndex];
      if (proj) {
        ctx.fillStyle = "#111318";
        ctx.font = "800 46px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.title, 56, 148);

        ctx.fillStyle = stop.accentColor;
        ctx.font = "600 22px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.tagline, 56, 190);

        ctx.fillStyle = "#3f3f46";
        ctx.font = "400 20px system-ui, -apple-system, sans-serif";
        const nextY = wrapText(ctx, proj.description, 56, 236, 910, 30, 4);

        // Highlights
        let hy = Math.max(nextY + 14, 368);
        proj.highlights.slice(0, 2).forEach((hl) => {
          ctx.fillStyle = stop.accentColor;
          ctx.fillRect(56, hy - 14, 6, 18);
          ctx.fillStyle = "#111318";
          ctx.font = "500 19px system-ui, -apple-system, sans-serif";
          ctx.fillText(hl, 74, hy);
          hy += 34;
        });

        // Bottom tech stack & View More button
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(56, 488, 672, 62);
        ctx.fillStyle = "#111318";
        ctx.font = "600 18px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.tech.slice(0, 4).join("  ·  "), 76, 526);

        // View More CTA button
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(744, 488, 224, 62);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 19px system-ui, -apple-system, sans-serif";
        ctx.fillText("VIEW MORE  →", 782, 526);
      }
    } else if (stop.id === "experience") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 42px system-ui, -apple-system, sans-serif";
      ctx.fillText("Experience & Education", 56, 142);

      PORTFOLIO_DATA.experience.forEach((exp, idx) => {
        const by = 176 + idx * 124;
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(56, by, 912, 106);
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(56, by, 6, 106);

        ctx.fillStyle = "#111318";
        ctx.font = "700 23px system-ui, -apple-system, sans-serif";
        ctx.fillText(`${exp.role} — ${exp.company}`, 82, by + 36);

        ctx.fillStyle = "#52525b";
        ctx.font = "500 18px system-ui, -apple-system, sans-serif";
        ctx.fillText(`${exp.period}  |  ${exp.location}`, 690, by + 36);

        ctx.fillStyle = "#3f3f46";
        ctx.font = "400 19px system-ui, -apple-system, sans-serif";
        wrapText(ctx, exp.highlights[0] ?? "", 82, by + 70, 860, 26, 2);
      });

      // Education + Achievement footer card
      ctx.fillStyle = "#111318";
      ctx.fillRect(56, 434, 912, 108);
      ctx.fillStyle = "#f5f4f0";
      ctx.font = "700 21px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        `${PORTFOLIO_DATA.owner.education.degree} — ${PORTFOLIO_DATA.owner.education.school}`,
        80,
        474
      );
      ctx.fillStyle = "#d4d4d8";
      ctx.font = "400 19px system-ui, -apple-system, sans-serif";
      ctx.fillText(
        `${PORTFOLIO_DATA.owner.education.period}  •  ${PORTFOLIO_DATA.owner.education.grade}  •  1st Place CodeSprint 2026`,
        80,
        512
      );
    } else if (stop.id === "contact") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 48px system-ui, -apple-system, sans-serif";
      ctx.fillText("Let's Build Together", 56, 174);

      ctx.fillStyle = stop.accentColor;
      ctx.font = "600 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(PORTFOLIO_DATA.owner.availability, 56, 224);

      ctx.fillStyle = "#27272a";
      ctx.font = "500 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Email: ${PORTFOLIO_DATA.owner.email}`, 56, 298);
      ctx.fillText(`GitHub: github.com/Raviu123`, 56, 342);
      ctx.fillText(`Phone: ${PORTFOLIO_DATA.owner.phone}  •  ${PORTFOLIO_DATA.owner.location}`, 56, 386);

      ctx.fillStyle = "#111318";
      ctx.fillRect(56, 452, 370, 58);
      ctx.fillStyle = "#f5f4f0";
      ctx.font = "600 20px system-ui, -apple-system, sans-serif";
      ctx.fillText("CONTACT LINKS BELOW  ↓", 88, 488);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function Signboard({ stop }: { stop: SignboardStop }) {
  const activeStop = useNavigationStore((s) => s.activeStop);
  const setActiveStop = useNavigationStore((s) => s.setActiveStop);
  const enterConference = useNavigationStore((s) => s.enterConference);
  const conferenceProjectIndex = useNavigationStore(
    (s) => s.conferenceProjectIndex
  );

  const isActive = activeStop === stop.index;
  const [width, height] = stop.boardSize;
  const poleHeight = Math.max(0.2, stop.boardPosition[1] - height * 0.5);
  const poleCenterY = -(stop.boardPosition[1] + height * 0.5) * 0.5;

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createSignboardTexture(stop);
  }, [stop]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (conferenceProjectIndex !== null) return;
    if (!isActive) {
      setActiveStop(stop.index);
    } else if (stop.projectIndex !== undefined) {
      enterConference(stop.projectIndex);
    }
  };

  return (
    <group
      position={stop.boardPosition}
      rotation={stop.boardRotation}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Realistic Anodized Dark Steel Billboard Frame */}
      <mesh position={[0, 0, -0.09]}>
        <boxGeometry args={[width + 0.22, height + 0.22, 0.16]} />
        <meshStandardMaterial color="#1c1e24" metalness={0.65} roughness={0.38} />
      </mesh>

      {/* Main Architectural Signage Face (subtle backlit lightbox for dusk legibility) */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={0.42}
          roughness={0.55}
          metalness={0.04}
        />
      </mesh>

      {/* Single Sidewalk Pedestal Steel Post (stops cleanly at bottom edge of board) */}
      <mesh position={[0, poleCenterY, -0.14]}>
        <cylinderGeometry args={[0.12, 0.14, poleHeight, 12]} />
        <meshStandardMaterial color="#27272a" metalness={0.75} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function SignboardsGroup() {
  return (
    <group>
      {SIGNBOARD_STOPS.map((stop) => (
        <Signboard key={stop.id} stop={stop} />
      ))}
    </group>
  );
}
