"use client";

import { useEffect, useRef } from "react";
import { useNavigationStore } from "@/store/useNavigationStore";
import { SIGNBOARD_STOPS } from "@/data/portfolio";

const DWELL_THRESHOLD_PX = 720;
const ARRIVAL_LOCK_MS = 900;
const SWIPE_THRESHOLD_PX = 65;

export function useScrollNavigation() {
  const dwellDelta = useRef(0);
  const lockUntil = useRef(0);
  const decayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const isBlocked = () => {
      const state = useNavigationStore.getState();
      return Boolean(
        state.selectedProject ||
          state.conferenceProjectIndex !== null ||
          state.is2DMode ||
          state.isMenuOpen
      );
    };

    const scheduleDwellReset = () => {
      if (decayTimer.current) clearTimeout(decayTimer.current);
      decayTimer.current = setTimeout(() => {
        dwellDelta.current = 0;
        useNavigationStore.getState().setDwellProgress(0);
      }, 3500);
    };

    const stepImmediate = (direction: 1 | -1) => {
      const now = Date.now();
      if (now < lockUntil.current) return;
      lockUntil.current = now + ARRIVAL_LOCK_MS;
      dwellDelta.current = 0;

      const { nextStop, prevStop } = useNavigationStore.getState();
      if (direction === 1) nextStop();
      else prevStop();
    };

    const onWheel = (e: WheelEvent) => {
      if (isBlocked()) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-scrollable='true']")) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 4) return;

      e.preventDefault();

      const now = Date.now();
      if (now < lockUntil.current) return;

      const {
        activeStop,
        introPhase,
        setIntroPhase,
        setDwellProgress,
        nextStop,
        prevStop,
      } = useNavigationStore.getState();

      if (introPhase === "aerial") {
        setIntroPhase("zooming");
        return;
      }
      if (introPhase === "zooming") return;

      // Prevent dwelling past first or last stop
      if (activeStop === 0 && delta < 0 && dwellDelta.current <= 0) return;
      if (
        activeStop === SIGNBOARD_STOPS.length - 1 &&
        delta > 0 &&
        dwellDelta.current >= 0
      ) {
        return;
      }

      // Clamp single wheel impulse so fast trackpad flicks still feel deliberate
      const clampedDelta = Math.max(-90, Math.min(90, delta));
      dwellDelta.current += clampedDelta;
      setDwellProgress(dwellDelta.current / DWELL_THRESHOLD_PX);
      scheduleDwellReset();

      if (dwellDelta.current >= DWELL_THRESHOLD_PX) {
        dwellDelta.current = 0;
        lockUntil.current = now + ARRIVAL_LOCK_MS;
        nextStop();
      } else if (dwellDelta.current <= -DWELL_THRESHOLD_PX) {
        dwellDelta.current = 0;
        lockUntil.current = now + ARRIVAL_LOCK_MS;
        prevStop();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const state = useNavigationStore.getState();
      if (e.key === "Escape") {
        if (state.conferenceProjectIndex !== null) state.exitConference();
        else if (state.selectedProject) state.setSelectedProject(null);
        else if (state.isMenuOpen) state.setIsMenuOpen(false);
        return;
      }

      if (state.conferenceProjectIndex !== null && !state.is2DMode) {
        if (e.key === " ") {
          e.preventDefault();
          state.setVideoPlaying(!state.videoPlaying);
        } else if (e.key === "m" || e.key === "M") {
          e.preventDefault();
          state.setVideoMuted(!state.videoMuted);
        }
        return;
      }

      if (isBlocked()) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        stepImmediate(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        stepImmediate(-1);
      } else if (e.key >= "1" && e.key <= String(SIGNBOARD_STOPS.length)) {
        dwellDelta.current = 0;
        state.setActiveStop(Number(e.key) - 1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (isBlocked() || e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-scrollable='true']")) return;
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStart.current || isBlocked()) {
        touchStart.current = null;
        return;
      }

      const touch = e.changedTouches[0];
      const dx = touchStart.current.x - touch.clientX;
      const dy = touchStart.current.y - touch.clientY;
      touchStart.current = null;

      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > SWIPE_THRESHOLD_PX) {
        stepImmediate(dy > 0 ? 1 : -1);
      } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD_PX) {
        stepImmediate(dx > 0 ? 1 : -1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      if (decayTimer.current) clearTimeout(decayTimer.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);
}
