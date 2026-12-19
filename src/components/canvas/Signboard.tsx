"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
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
      ctx.font = "400 26px system-ui, -apple-system, sans-serif";
      wrapText(ctx, PORTFOLIO_DATA.owner.bio, 56, 198, 910, 38, 5);

      const stats = PORTFOLIO_DATA.owner.stats;
      const gap = 24;
      const cardW = (912 - Math.max(0, stats.length - 1) * gap) / Math.max(1, stats.length);
      stats.forEach((st, idx) => {
        const bx = 56 + idx * (cardW + gap);
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(bx, 412, cardW, 120);
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(bx, 412, cardW, 5);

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
        ctx.font = "700 25px system-ui, -apple-system, sans-serif";
        ctx.fillText(group.category, bx + 24, by + 40);

        ctx.fillStyle = "#3f3f46";
        ctx.font = "400 22px system-ui, -apple-system, sans-serif";
        wrapText(ctx, group.items.join("  •  "), bx + 24, by + 80, 396, 32, 3);
      });
    } else if (stop.projectIndex !== undefined) {
      const proj = PORTFOLIO_DATA.projects[stop.projectIndex];
      if (proj) {
        ctx.fillStyle = "#111318";
        ctx.font = "800 46px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.title, 56, 148);

        ctx.fillStyle = stop.accentColor;
        ctx.font = "600 24px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.tagline, 56, 190);

        ctx.fillStyle = "#3f3f46";
        ctx.font = "400 22px system-ui, -apple-system, sans-serif";
        const nextY = wrapText(ctx, proj.description, 56, 234, 912, 31, 4);

        // Highlights
        let hy = Math.max(nextY + 14, 372);
        proj.highlights.slice(0, 2).forEach((hl) => {
          ctx.fillStyle = stop.accentColor;
          ctx.fillRect(56, hy - 15, 6, 20);
          ctx.fillStyle = "#111318";
          ctx.font = "500 21px system-ui, -apple-system, sans-serif";
          ctx.fillText(hl, 74, hy);
          hy += 36;
        });

        // Bottom tech stack & recessed slots for GitHub + View More CTAs
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(56, 488, 512, 62);
        ctx.fillStyle = "#111318";
        ctx.font = "600 19px system-ui, -apple-system, sans-serif";
        ctx.fillText(proj.tech.slice(0, 3).join("  ·  "), 76, 526);

        // Subtle recessed base shadow under the popping 3D View More button
        ctx.fillStyle = "#d4d4d8";
        ctx.fillRect(744, 488, 224, 62);
      }
    } else if (stop.id === "experience") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 42px system-ui, -apple-system, sans-serif";
      ctx.fillText("Experience", 56, 136);

      PORTFOLIO_DATA.experience.forEach((exp, idx) => {
        const by = 162 + idx * 204;
        const cardH = 188;
        ctx.fillStyle = "#ebe9e2";
        ctx.fillRect(56, by, 912, cardH);
        ctx.fillStyle = stop.accentColor;
        ctx.fillRect(56, by, 6, cardH);

        ctx.fillStyle = "#111318";
        ctx.font = "700 24px system-ui, -apple-system, sans-serif";
        ctx.fillText(`${exp.role}  |  ${exp.company}`, 82, by + 36);

        ctx.fillStyle = "#52525b";
        ctx.font = "600 18px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(`${exp.location}  •  ${exp.period}`, 944, by + 36);
        ctx.textAlign = "left";

        let hy = by + 68;
        exp.highlights.slice(0, 2).forEach((hl) => {
          ctx.fillStyle = stop.accentColor;
          ctx.beginPath();
          ctx.arc(88, hy - 5, 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#3f3f46";
          ctx.font = "400 19px system-ui, -apple-system, sans-serif";
          hy = wrapText(ctx, hl, 102, hy, 842, 24, 3);
          hy += 6;
        });
      });
    } else if (stop.id === "contact") {
      ctx.fillStyle = "#111318";
      ctx.font = "800 48px system-ui, -apple-system, sans-serif";
      ctx.fillText("Let's Build Together", 56, 174);

      ctx.fillStyle = stop.accentColor;
      ctx.font = "600 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(PORTFOLIO_DATA.owner.availability, 56, 224);

      ctx.fillStyle = "#27272a";
      ctx.font = "500 26px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Email: ${PORTFOLIO_DATA.owner.email}`, 56, 294);
      ctx.fillText(`GitHub: github.com/Raviu123`, 56, 338);
      ctx.fillText(`LinkedIn: linkedin.com/in/ravinarayana-u`, 56, 382);
      ctx.fillText(`Phone: ${PORTFOLIO_DATA.owner.phone}  •  ${PORTFOLIO_DATA.owner.location}`, 56, 426);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

const SHINE_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHINE_FRAGMENT = `
  uniform sampler2D uMap;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    // Diagonal shine sweep across button every ~2.4s
    float diag = vUv.x - vUv.y * 0.42;
    float cycle = fract(uTime * 0.42);
    float sweepPos = cycle * 2.4 - 0.7;
    float dist = abs(diag - sweepPos);
    float shine = smoothstep(0.22, 0.0, dist) * 0.42;
    vec3 col = tex.rgb + vec3(shine);
    gl_FragColor = vec4(col, tex.a);
  }
`;

function createViewMoreTexture(accentColor: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 0, 256, 72);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("VIEW MORE  →", 128, 37);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function ViewMoreButton({
  boardWidth,
  boardHeight,
  accentColor,
  onTrigger,
}: {
  boardWidth: number;
  boardHeight: number;
  accentColor: string;
  onTrigger: (e: ThreeEvent<MouseEvent>) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const btnW = (224 / 1024) * boardWidth;
  const btnH = (62 / 600) * boardHeight;
  const btnX = ((744 + 112) / 1024 - 0.5) * boardWidth;
  const btnY = (0.5 - (488 + 31) / 600) * boardHeight;

  const uniforms = useMemo(
    () => ({
      uMap: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const tex = createViewMoreTexture(accentColor);
    if (shaderRef.current && tex) {
      shaderRef.current.uniforms.uMap.value = tex;
    }
    return () => {
      tex?.dispose();
    };
  }, [accentColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (groupRef.current) {
      const pulse = 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 3.4);
      const targetScale = hovered ? 1.09 : 1.0 + pulse * 0.045;
      const targetZ = hovered ? 0.075 : 0.032 + pulse * 0.022;
      const lerpFactor = 1 - Math.exp(-10 * dt);
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        lerpFactor
      );
      groupRef.current.scale.set(nextScale, nextScale, 1);
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        targetZ,
        lerpFactor
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[btnX, btnY, 0.035]}
      onClick={onTrigger}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Subtle 3D button backing plate */}
      <mesh position={[0, 0, -0.014]}>
        <boxGeometry args={[btnW, btnH, 0.024]} />
        <meshStandardMaterial color={accentColor} roughness={0.4} />
      </mesh>
      {/* Front face with diagonal shine slide shader */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[btnW, btnH]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={SHINE_VERTEX}
          fragmentShader={SHINE_FRAGMENT}
          uniforms={uniforms}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function createContactPillTexture(
  label: string,
  bgColor: string,
  textColor: string,
  w = 256
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = textColor;
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, w / 2, 37);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function ContactBoardButton({
  xPx,
  yPx,
  wPx,
  hPx,
  boardWidth,
  boardHeight,
  label,
  bgColor,
  textColor,
  onClick,
}: {
  xPx: number;
  yPx: number;
  wPx: number;
  hPx: number;
  boardWidth: number;
  boardHeight: number;
  label: string;
  bgColor: string;
  textColor: string;
  onClick: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const btnW = (wPx / 1024) * boardWidth;
  const btnH = (hPx / 600) * boardHeight;
  const btnX = ((xPx + wPx * 0.5) / 1024 - 0.5) * boardWidth;
  const btnY = (0.5 - (yPx + hPx * 0.5) / 600) * boardHeight;

  useEffect(() => {
    const tex = createContactPillTexture(label, bgColor, textColor, Math.max(256, Math.round(wPx)));
    if (matRef.current && tex) {
      matRef.current.map = tex;
      matRef.current.needsUpdate = true;
    }
    return () => {
      tex?.dispose();
    };
  }, [label, bgColor, textColor, wPx]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.1);
    const targetScale = hovered ? 1.06 : 1.0;
    const targetZ = hovered ? 0.065 : 0.032;
    const k = 1 - Math.exp(-12 * dt);
    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k);
    groupRef.current.scale.set(nextScale, nextScale, 1);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, k);
  });

  return (
    <group
      ref={groupRef}
      position={[btnX, btnY, 0.032]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, 0, -0.012]}>
        <boxGeometry args={[btnW, btnH, 0.02]} />
        <meshStandardMaterial color={bgColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[btnW, btnH]} />
        <meshBasicMaterial ref={matRef} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ContactBoardButtons({
  boardWidth,
  boardHeight,
  accentColor,
}: {
  boardWidth: number;
  boardHeight: number;
  accentColor: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <ContactBoardButton
        xPx={56}
        yPx={466}
        wPx={374}
        hPx={62}
        boardWidth={boardWidth}
        boardHeight={boardHeight}
        label={copied ? "Copied ✓" : PORTFOLIO_DATA.owner.email}
        bgColor={accentColor}
        textColor="#ffffff"
        onClick={handleCopy}
      />
      <ContactBoardButton
        xPx={446}
        yPx={466}
        wPx={162}
        hPx={62}
        boardWidth={boardWidth}
        boardHeight={boardHeight}
        label="Email ↗"
        bgColor="#18181b"
        textColor="#f5f4f0"
        onClick={() => {
          window.location.href = `mailto:${PORTFOLIO_DATA.owner.email}`;
        }}
      />
      <ContactBoardButton
        xPx={624}
        yPx={466}
        wPx={162}
        hPx={62}
        boardWidth={boardWidth}
        boardHeight={boardHeight}
        label="GitHub ↗"
        bgColor="#18181b"
        textColor="#f5f4f0"
        onClick={() => {
          window.open(PORTFOLIO_DATA.owner.github, "_blank", "noopener,noreferrer");
        }}
      />
      <ContactBoardButton
        xPx={802}
        yPx={466}
        wPx={166}
        hPx={62}
        boardWidth={boardWidth}
        boardHeight={boardHeight}
        label="LinkedIn ↗"
        bgColor="#18181b"
        textColor="#f5f4f0"
        onClick={() => {
          window.open(PORTFOLIO_DATA.owner.linkedin, "_blank", "noopener,noreferrer");
        }}
      />
    </>
  );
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

      {/* GitHub + Popping Shine-Slide View More CTA on Project Boards */}
      {stop.projectIndex !== undefined && (
        <>
          {PORTFOLIO_DATA.projects[stop.projectIndex]?.githubUrl && (
            <ContactBoardButton
              xPx={584}
              yPx={488}
              wPx={146}
              hPx={62}
              boardWidth={width}
              boardHeight={height}
              label="GitHub ↗"
              bgColor="#18181b"
              textColor="#f5f4f0"
              onClick={() => {
                const url = PORTFOLIO_DATA.projects[stop.projectIndex!]?.githubUrl;
                if (url) window.open(url, "_blank", "noopener,noreferrer");
              }}
            />
          )}
          <ViewMoreButton
            boardWidth={width}
            boardHeight={height}
            accentColor={stop.accentColor}
            onTrigger={(e) => {
              e.stopPropagation();
              if (conferenceProjectIndex !== null) return;
              setActiveStop(stop.index);
              enterConference(stop.projectIndex!);
            }}
          />
        </>
      )}

      {/* Interactive 3D Contact Buttons on Contact Board */}
      {stop.id === "contact" && (
        <ContactBoardButtons
          boardWidth={width}
          boardHeight={height}
          accentColor={stop.accentColor}
        />
      )}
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
