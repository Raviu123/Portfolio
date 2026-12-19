"use client";

import { useEffect, useRef } from "react";
import { useNavigationStore } from "@/store/useNavigationStore";

export function AmbientMusicPlayer() {
  const isMusicEnabled = useNavigationStore((s) => s.isMusicEnabled);
  const conferenceProjectIndex = useNavigationStore(
    (s) => s.conferenceProjectIndex
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasInteracted = useRef(false);

  const shouldPlay = isMusicEnabled && conferenceProjectIndex === null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio("/audio/ambient-city.mp3");
    audio.loop = true;
    audio.volume = 0.28;
    audio.preload = "none";
    audioRef.current = audio;

    const tryStart = () => {
      hasInteracted.current = true;
      const state = useNavigationStore.getState();
      if (state.isMusicEnabled && state.conferenceProjectIndex === null) {
        audio.play().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", tryStart, { once: true });
    window.addEventListener("keydown", tryStart, { once: true });
    window.addEventListener("wheel", tryStart, { once: true, passive: true });
    window.addEventListener("touchstart", tryStart, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointerdown", tryStart);
      window.removeEventListener("keydown", tryStart);
      window.removeEventListener("wheel", tryStart);
      window.removeEventListener("touchstart", tryStart);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (shouldPlay) {
      if (hasInteracted.current) {
        audio.play().catch(() => {});
      }
    } else {
      audio.pause();
    }
  }, [shouldPlay]);

  return null;
}
