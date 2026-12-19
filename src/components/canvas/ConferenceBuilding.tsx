"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  PORTFOLIO_DATA,
  ProjectItem,
  SIGNBOARD_STOPS,
  SignboardStop,
} from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

function createMarqueeTexture(hallName: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#f5f4f0";
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = "#111827";
    ctx.font = "800 32px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(hallName, 256, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function ConferenceBuilding({
  stop,
  project,
  projectIndex,
}: {
  stop: SignboardStop;
  project: ProjectItem;
  projectIndex: number;
}) {
  const conf = stop.conferenceBuilding;
  const conferenceProjectIndex = useNavigationStore(
    (s) => s.conferenceProjectIndex
  );
  const conferencePhase = useNavigationStore((s) => s.conferencePhase);
  const videoPlaying = useNavigationStore((s) => s.videoPlaying);
  const videoMuted = useNavigationStore((s) => s.videoMuted);
  const videoRestartNonce = useNavigationStore((s) => s.videoRestartNonce);
  const setVideoMuted = useNavigationStore((s) => s.setVideoMuted);

  const isThisBuilding = conferenceProjectIndex === projectIndex;
  const shouldDoorsOpen =
    isThisBuilding &&
    (conferencePhase === "approaching" ||
      conferencePhase === "entering" ||
      conferencePhase === "inside");
  const shouldStream =
    isThisBuilding &&
    (conferencePhase === "entering" || conferencePhase === "inside");

  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoTexRef = useRef<THREE.VideoTexture | null>(null);
  const doorOpenAmount = useRef(0);

  const marqueeTex = useMemo(
    () => createMarqueeTexture(project.hallName),
    [project.hallName]
  );

  // Lazy-load video only when this building is entered (saves mobile RAM & bandwidth)
  useEffect(() => {
    if (typeof document === "undefined" || !isThisBuilding) return;
    const video = document.createElement("video");
    video.src = project.promoVideo;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.crossOrigin = "anonymous";

    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;

    videoRef.current = video;
    videoTexRef.current = tex;

    const mat = screenMatRef.current;
    if (mat) {
      mat.map = tex;
      mat.needsUpdate = true;
    }

    return () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      videoRef.current = null;
      if (mat) {
        mat.map = null;
      }
      tex.dispose();
      videoTexRef.current = null;
    };
  }, [isThisBuilding, project.promoVideo]);

  // Control playback & audio when inside the conference hall
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = videoMuted;

    if (!shouldStream) {
      video.pause();
      if (!isThisBuilding) {
        video.currentTime = 0;
      }
      return;
    }

    if (videoPlaying) {
      video.play().catch(() => {
        // Browser blocked unmuted autoplay; fall back to muted autoplay so video always starts
        video.muted = true;
        setVideoMuted(true);
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [shouldStream, isThisBuilding, videoPlaying, videoMuted, setVideoMuted]);

  // Handle restart button
  useEffect(() => {
    if (!isThisBuilding || videoRestartNonce === 0) return;
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [isThisBuilding, videoRestartNonce]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    const targetOpen = shouldDoorsOpen ? 1 : 0;
    if (Math.abs(doorOpenAmount.current - targetOpen) > 0.002) {
      doorOpenAmount.current = THREE.MathUtils.lerp(
        doorOpenAmount.current,
        targetOpen,
        1 - Math.exp(-5.5 * dt)
      );
      if (leftDoorRef.current) {
        leftDoorRef.current.position.x = -0.95 - doorOpenAmount.current * 1.75;
      }
      if (rightDoorRef.current) {
        rightDoorRef.current.position.x = 0.95 + doorOpenAmount.current * 1.75;
      }
    }
  });

  if (!conf) return null;

  return (
    <group position={conf.position} rotation={[0, conf.rotationY, 0]}>
      {/* Warm Stone Entrance Plaza Walkway */}
      <mesh position={[0, 0.06, -7.4]}>
        <boxGeometry args={[4.4, 0.12, 3.0]} />
        <meshStandardMaterial color="#d6d3cb" roughness={0.85} />
      </mesh>

      {/* Light Oak Conference Hall Floor */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[11.2, 0.16, 12.0]} />
        <meshStandardMaterial
          color="#d6cbb8"
          emissive="#f5efe6"
          emissiveIntensity={0.28}
          roughness={0.75}
        />
      </mesh>

      {/* Bright Cream Ceiling + Skylight Panels */}
      <mesh position={[0, 7.2, 0]}>
        <boxGeometry args={[11.6, 0.3, 12.4]} />
        <meshStandardMaterial
          color="#f5f3ee"
          emissive="#fffbf2"
          emissiveIntensity={0.45}
          roughness={0.8}
        />
      </mesh>
      <mesh position={[0, 7.03, 0.8]}>
        <boxGeometry args={[6.6, 0.04, 5.2]} />
        <meshBasicMaterial color="#fffdf7" />
      </mesh>

      {/* Warm Ivory Plaster Side & Back Walls */}
      <mesh position={[-5.6, 3.6, 0]}>
        <boxGeometry args={[0.4, 7.2, 12.2]} />
        <meshStandardMaterial
          color="#ebe8e0"
          emissive="#f5f2eb"
          emissiveIntensity={0.35}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[5.6, 3.6, 0]}>
        <boxGeometry args={[0.4, 7.2, 12.2]} />
        <meshStandardMaterial
          color="#ebe8e0"
          emissive="#f5f2eb"
          emissiveIntensity={0.35}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 3.6, 6.0]}>
        <boxGeometry args={[11.4, 7.2, 0.4]} />
        <meshStandardMaterial
          color="#e5e2d9"
          emissive="#f5f2eb"
          emissiveIntensity={0.32}
          roughness={0.85}
        />
      </mesh>

      {/* Warm Wood Acoustic Trim */}
      <mesh position={[-5.35, 3.3, 1.2]}>
        <boxGeometry args={[0.08, 4.4, 7.5]} />
        <meshStandardMaterial
          color="#b08968"
          emissive="#b08968"
          emissiveIntensity={0.18}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[5.35, 3.3, 1.2]}>
        <boxGeometry args={[0.08, 4.4, 7.5]} />
        <meshStandardMaterial
          color="#b08968"
          emissive="#b08968"
          emissiveIntensity={0.18}
          roughness={0.7}
        />
      </mesh>

      {/* Architectural Stone Front Facade */}
      <mesh position={[-3.85, 3.6, -6.0]}>
        <boxGeometry args={[3.7, 7.2, 0.35]} />
        <meshStandardMaterial color="#dcd8ce" roughness={0.75} />
      </mesh>
      <mesh position={[3.85, 3.6, -6.0]}>
        <boxGeometry args={[3.7, 7.2, 0.35]} />
        <meshStandardMaterial color="#dcd8ce" roughness={0.75} />
      </mesh>
      <mesh position={[0, 5.5, -6.0]}>
        <boxGeometry args={[4.0, 3.4, 0.35]} />
        <meshStandardMaterial color="#dcd8ce" roughness={0.75} />
      </mesh>

      {/* Clean Architectural Plaque Sign above Entrance */}
      <mesh position={[0, 4.75, -6.2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[4.2, 1.0]} />
        <meshBasicMaterial map={marqueeTex} />
      </mesh>

      {/* Sliding Glass & Dark Steel Entrance Doors */}
      <group ref={leftDoorRef} position={[-0.95, 1.9, -5.92]}>
        <mesh>
          <boxGeometry args={[1.88, 3.76, 0.08]} />
          <meshStandardMaterial
            color="#e0f2fe"
            transparent
            opacity={0.32}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0.88, 0, -0.05]}>
          <boxGeometry args={[0.08, 3.76, 0.1]} />
          <meshStandardMaterial color="#27272a" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>

      <group ref={rightDoorRef} position={[0.95, 1.9, -5.92]}>
        <mesh>
          <boxGeometry args={[1.88, 3.76, 0.08]} />
          <meshStandardMaterial
            color="#e0f2fe"
            transparent
            opacity={0.32}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[-0.88, 0, -0.05]}>
          <boxGeometry args={[0.08, 3.76, 0.1]} />
          <meshStandardMaterial color="#27272a" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>

      {/* Warm Walnut Conference Table & Minimalist Chairs */}
      <mesh position={[0, 0.78, 1.4]}>
        <boxGeometry args={[4.6, 0.1, 1.7]} />
        <meshStandardMaterial
          color="#8b5e3c"
          emissive="#6f472b"
          emissiveIntensity={0.22}
          roughness={0.5}
        />
      </mesh>
      <mesh position={[-1.5, 0.4, 1.4]}>
        <boxGeometry args={[0.16, 0.72, 1.0]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} />
      </mesh>
      <mesh position={[1.5, 0.4, 1.4]}>
        <boxGeometry args={[0.16, 0.72, 1.0]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} />
      </mesh>

      {[-1.5, 0, 1.5].map((cx) => (
        <group key={`chairs-${cx}`}>
          <mesh position={[cx, 0.48, 0.2]}>
            <boxGeometry args={[0.5, 0.12, 0.5]} />
            <meshStandardMaterial color="#52525b" roughness={0.65} />
          </mesh>
          <mesh position={[cx, 0.48, 2.6]}>
            <boxGeometry args={[0.5, 0.12, 0.5]} />
            <meshStandardMaterial color="#52525b" roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Large Presentation Screen Frame */}
      <mesh position={[0, 3.2, 5.72]}>
        <boxGeometry args={[9.1, 5.2, 0.12]} />
        <meshStandardMaterial color="#1f2937" roughness={0.45} />
      </mesh>

      {/* Large Streaming Video Screen (hardware-decoded VideoTexture) */}
      <mesh position={[0, 3.2, 5.64]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[8.8, 4.95]} />
        <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function ConferenceBuildingsGroup() {
  return (
    <group>
      {SIGNBOARD_STOPS.map((stop) => {
        if (stop.projectIndex === undefined || !stop.conferenceBuilding) {
          return null;
        }
        const project = PORTFOLIO_DATA.projects[stop.projectIndex];
        if (!project) return null;
        return (
          <ConferenceBuilding
            key={`hall-${stop.id}`}
            stop={stop}
            project={project}
            projectIndex={stop.projectIndex}
          />
        );
      })}
    </group>
  );
}
