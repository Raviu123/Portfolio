"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { HudOverlay } from "@/components/ui/HudOverlay";
import { MobileControls } from "@/components/ui/MobileControls";
import { ProjectDrawer } from "@/components/ui/ProjectDrawer";
import { AmbientMusicPlayer } from "@/components/ui/AmbientMusicPlayer";
import { Fallback2DView } from "@/components/ui/Fallback2DView";
import { useScrollNavigation } from "@/hooks/useScrollNavigation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useNavigationStore } from "@/store/useNavigationStore";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const CityScene = dynamic(
  () => import("@/components/canvas/CityScene").then((m) => m.CityScene),
  {
    ssr: false,
    loading: () => null,
  }
);

export function PortfolioExperience() {
  useScrollNavigation();

  const prefersReducedMotion = usePrefersReducedMotion();
  const is2DMode = useNavigationStore((s) => s.is2DMode);
  const setIs2DMode = useNavigationStore((s) => s.setIs2DMode);
  const isSceneReady = useNavigationStore((s) => s.isSceneReady);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIs2DMode(true);
    }
  }, [prefersReducedMotion, setIs2DMode]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050711] text-slate-100">
      {/* Instant SSR-friendly intro backdrop until 3D Canvas is ready */}
      {!is2DMode && !isSceneReady && (
        <div className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-[#09090b] px-6 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {PORTFOLIO_DATA.owner.name}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            {PORTFOLIO_DATA.owner.role}
          </p>
          <div className="mt-6 h-0.5 w-32 overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-zinc-300" />
          </div>
        </div>
      )}

      {/* 3D Tokyo Night World or 2D Reader Mode */}
      {is2DMode ? <Fallback2DView /> : <CityScene />}

      {/* Synchronized Responsive HUD & Mobile Controls */}
      <HudOverlay />
      <MobileControls />
      <ProjectDrawer />
      <AmbientMusicPlayer />
    </div>
  );
}
