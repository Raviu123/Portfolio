"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { SpiderVerseSky } from "./SpiderVerseSky";
import { NewYorkStreet } from "./NewYorkStreet";
import { TrafficCars } from "./TrafficCars";
import { SignboardsGroup } from "./Signboard";
import { ConferenceBuildingsGroup } from "./ConferenceBuilding";
import { useNavigationStore } from "@/store/useNavigationStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function CityScene() {
  const qualityTier = useNavigationStore((s) => s.qualityTier);
  const setQualityTier = useNavigationStore((s) => s.setQualityTier);
  const setIsSceneReady = useNavigationStore((s) => s.setIsSceneReady);
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="fixed inset-0 z-0 h-full w-full bg-[#140e24]">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{ fov: 48, near: 0.1, far: 360, position: [8, 26, 24] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={() => setIsSceneReady(true)}
      >
        <color attach="background" args={["#1a1033"]} />
        <fogExp2 attach="fog" args={["#f59e7a", 0.0085]} />

        {/* Base ambient fill (sky hemisphere + sun light are synced in SpiderVerseSky) */}
        <ambientLight intensity={0.45} color="#cbd5e1" />

        <PerformanceMonitor
          onDecline={() => {
            if (qualityTier === "high") setQualityTier("medium");
            else if (qualityTier === "medium") setQualityTier("low");
          }}
        />

        <Suspense fallback={null}>
          <SpiderVerseSky />
          <CameraRig />
          <NewYorkStreet />
          <TrafficCars />
          <SignboardsGroup />
          <ConferenceBuildingsGroup />
        </Suspense>
      </Canvas>
    </div>
  );
}
