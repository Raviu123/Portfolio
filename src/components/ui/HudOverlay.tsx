"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ArrowUpRight,
  Layers,
  Mail,
  Menu,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  LogOut,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PORTFOLIO_DATA, SIGNBOARD_STOPS } from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

export function HudOverlay() {
  const activeStop = useNavigationStore((s) => s.activeStop);
  const setActiveStop = useNavigationStore((s) => s.setActiveStop);
  const nextStop = useNavigationStore((s) => s.nextStop);
  const prevStop = useNavigationStore((s) => s.prevStop);
  const enterConference = useNavigationStore((s) => s.enterConference);
  const exitConference = useNavigationStore((s) => s.exitConference);
  const conferenceProjectIndex = useNavigationStore(
    (s) => s.conferenceProjectIndex
  );
  const videoPlaying = useNavigationStore((s) => s.videoPlaying);
  const setVideoPlaying = useNavigationStore((s) => s.setVideoPlaying);
  const videoMuted = useNavigationStore((s) => s.videoMuted);
  const setVideoMuted = useNavigationStore((s) => s.setVideoMuted);
  const restartVideo = useNavigationStore((s) => s.restartVideo);
  const is2DMode = useNavigationStore((s) => s.is2DMode);
  const setIs2DMode = useNavigationStore((s) => s.setIs2DMode);
  const isMenuOpen = useNavigationStore((s) => s.isMenuOpen);
  const setIsMenuOpen = useNavigationStore((s) => s.setIsMenuOpen);

  const [copied, setCopied] = useState(false);
  const current = SIGNBOARD_STOPS[activeStop] ?? SIGNBOARD_STOPS[0];

  const handleCopyEmail = async () => {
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
      {/* Top Navigation Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-5">
        <button
          type="button"
          onClick={() => setActiveStop(0)}
          className="pointer-events-auto rounded-full border border-white/10 bg-zinc-950/70 px-4 py-2 text-sm font-medium tracking-tight text-zinc-100 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900/80"
        >
          {PORTFOLIO_DATA.owner.name}
        </button>

        {/* Desktop Segmented Navigation */}
        {!is2DMode && (
          <nav
            aria-label="Portfolio sections"
            className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-white/10 bg-zinc-950/70 p-1 shadow-lg shadow-black/20 backdrop-blur-xl lg:flex"
          >
            {SIGNBOARD_STOPS.map((stop) => {
              const active = stop.index === activeStop;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setActiveStop(stop.index)}
                  className={`rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {stop.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIs2DMode(!is2DMode)}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/70 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900/80 hover:text-white"
            title={is2DMode ? "Switch to 3D City" : "Switch to Reader View"}
          >
            <Layers className="h-3.5 w-3.5 text-zinc-400" />
            <span>{is2DMode ? "3D View" : "Reader View"}</span>
          </button>

          {!is2DMode && (
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle section menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-950/70 text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900/80 lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </header>

      {/* Mobile / Tablet Quick-Jump Menu */}
      {isMenuOpen && !is2DMode && (
        <div
          className="fixed inset-0 z-40 flex items-start justify-end bg-black/50 p-4 pt-16 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border border-white/10 bg-zinc-950/95 p-2 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-2 text-[11px] font-medium text-zinc-500">
              Sections
            </div>
            <div className="flex flex-col gap-0.5">
              {SIGNBOARD_STOPS.map((stop) => {
                const active = stop.index === activeStop;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveStop(stop.index)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      active
                        ? "bg-white text-zinc-950 font-medium"
                        : "text-zinc-300 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span>{stop.label}</span>
                    <span
                      className={`text-xs ${
                        active ? "text-zinc-600" : "text-zinc-500"
                      }`}
                    >
                      0{stop.index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Bottom Contextual Action Bar */}
      {!is2DMode && conferenceProjectIndex === null && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden items-end justify-between px-6 md:flex">
          {/* Left: Contextual Actions + Subtle Location Indicator */}
          <div className="pointer-events-auto flex flex-col gap-2.5">
            {current.projectIndex !== undefined &&
              PORTFOLIO_DATA.projects[current.projectIndex] && (
                <button
                  type="button"
                  onClick={() => enterConference(current.projectIndex!)}
                  className="flex items-center gap-1.5 self-start rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 shadow-lg shadow-black/20 transition hover:bg-zinc-200"
                >
                  <span>
                    View More — Enter {PORTFOLIO_DATA.projects[current.projectIndex].title} Hall
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}

            {current.id === "contact" && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 shadow-lg shadow-black/20 transition hover:bg-zinc-200"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? "Copied" : PORTFOLIO_DATA.owner.email}</span>
                </button>
                <a
                  href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/75 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Email</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.owner.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/75 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900"
                >
                  <GithubIcon className="h-3.5 w-3.5 text-zinc-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.owner.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/75 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-zinc-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            )}

            <div className="flex items-center gap-2.5 self-start rounded-full border border-white/10 bg-zinc-950/70 px-4 py-2 text-xs text-zinc-400 shadow-lg shadow-black/20 backdrop-blur-xl">
              <span className="font-medium text-zinc-200">
                {current.label}
              </span>
              <span className="text-zinc-600">•</span>
              <span>
                {activeStop + 1} of {SIGNBOARD_STOPS.length}
              </span>
            </div>
          </div>

          {/* Right: Prev / Next Controls */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={prevStop}
              disabled={activeStop === 0}
              aria-label="Previous board"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-950/75 text-zinc-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:bg-zinc-900 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextStop}
              disabled={activeStop === SIGNBOARD_STOPS.length - 1}
              aria-label="Next board"
              className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-zinc-950 shadow-lg shadow-black/20 transition hover:bg-zinc-200 disabled:opacity-30"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Desktop Conference Hall Controls */}
      {!is2DMode && conferenceProjectIndex !== null && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 hidden items-center justify-between px-6 md:flex">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/80 px-4 py-2 text-xs text-zinc-300 shadow-lg shadow-black/30 backdrop-blur-xl">
            <span className="font-semibold text-white">
              {PORTFOLIO_DATA.projects[conferenceProjectIndex]?.hallName}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">Promo Explainer</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/80 p-1.5 shadow-lg shadow-black/30 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setVideoPlaying(!videoPlaying)}
              className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20"
            >
              {videoPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>{videoPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              onClick={() => setVideoMuted(!videoMuted)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                videoMuted
                  ? "bg-amber-500/20 text-amber-200 hover:bg-amber-500/30"
                  : "text-zinc-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {videoMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
              <span>{videoMuted ? "Unmute Sound" : "Sound On"}</span>
            </button>

            <button
              type="button"
              onClick={restartVideo}
              className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart</span>
            </button>
          </div>

          <button
            type="button"
            onClick={exitConference}
            className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-zinc-950 shadow-lg shadow-black/30 transition hover:bg-zinc-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Exit to Street</span>
          </button>
        </div>
      )}
    </>
  );
}
