"use client";

import { useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Check,
  ArrowUpRight,
  LogOut,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PORTFOLIO_DATA, SIGNBOARD_STOPS } from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

export function MobileControls() {
  const activeStop = useNavigationStore((s) => s.activeStop);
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

  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const touchStartY = useRef<number | null>(null);

  if (is2DMode) return null;

  if (conferenceProjectIndex !== null) {
    return (
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2 p-3 pb-4 md:hidden">
        <div className="pointer-events-auto flex items-center justify-between gap-1.5 rounded-full border border-white/10 bg-zinc-950/85 p-1.5 shadow-lg shadow-black/40 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setVideoPlaying(!videoPlaying)}
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-200"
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
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${
              videoMuted ? "bg-amber-500/20 text-amber-200" : "text-zinc-200"
            }`}
          >
            {videoMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span>{videoMuted ? "Unmute" : "Sound"}</span>
          </button>

          <button
            type="button"
            onClick={restartVideo}
            aria-label="Restart video"
            className="flex items-center justify-center rounded-full p-2 text-zinc-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={exitConference}
            className="flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-950"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </div>
    );
  }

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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 p-3 pb-4 md:hidden">
      {/* Collapsible Glass Info Card (~25% total bottom footprint by default, expands to ~40vh) */}
      <div
        data-scrollable="true"
        className={`pointer-events-auto rounded-2xl border border-white/10 bg-zinc-950/85 px-4 pb-3 pt-2 text-zinc-100 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 ${
          isExpanded
            ? "max-h-[40vh] overflow-y-auto"
            : "max-h-[17vh] overflow-hidden"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          onTouchStart={(e) => {
            e.stopPropagation();
            touchStartY.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            e.stopPropagation();
            const endY = e.changedTouches[0]?.clientY;
            if (touchStartY.current !== null && endY !== undefined) {
              const dy = touchStartY.current - endY;
              if (dy > 20) setIsExpanded(true);
              else if (dy < -20) setIsExpanded(false);
            }
            touchStartY.current = null;
          }}
          aria-label={isExpanded ? "Collapse details" : "Expand details"}
          className="mb-1.5 flex w-full flex-col items-center gap-1.5 pt-0.5 text-left"
        >
          <span className="h-1 w-9 rounded-full bg-white/25" />
          <div className="flex w-full items-center justify-between">
            <span className="text-xs font-medium text-zinc-300">
              {current.label}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-zinc-400">
              <span>
                {current.index + 1} / {SIGNBOARD_STOPS.length}
              </span>
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
            </span>
          </div>
        </button>

        {current.id === "hero" && (
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              {PORTFOLIO_DATA.owner.name}
            </h1>
            <p className="text-xs text-zinc-300">{PORTFOLIO_DATA.owner.role}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Swipe or tap Next to move along the avenue from one board to the
              next.
            </p>
          </div>
        )}

        {current.id === "about" && (
          <div>
            <p className="text-xs leading-relaxed text-zinc-300">
              {PORTFOLIO_DATA.owner.bio}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {PORTFOLIO_DATA.owner.stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 text-center"
                >
                  <div className="text-sm font-semibold text-white">
                    {st.value}
                  </div>
                  <div className="text-[10px] text-zinc-400">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {current.id === "skills" && (
          <div className="grid grid-cols-2 gap-2">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5"
              >
                <div className="text-[11px] font-medium text-zinc-100">
                  {group.category}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-zinc-400">
                  {group.items.slice(0, 4).join(" · ")}
                </div>
              </div>
            ))}
          </div>
        )}

        {current.projectIndex !== undefined &&
          PORTFOLIO_DATA.projects[current.projectIndex] && (() => {
            const proj = PORTFOLIO_DATA.projects[current.projectIndex!];
            return (
              <div className="space-y-2">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {proj.title}
                  </div>
                  <div className="text-[11px] text-zinc-400">{proj.tagline}</div>
                </div>
                <p className="text-xs leading-relaxed text-zinc-300">
                  {proj.description}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => enterConference(current.projectIndex!)}
                    className="flex flex-1 items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-medium text-white"
                  >
                    <span>View More — Enter Hall</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />
                  </button>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-medium text-zinc-200"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })()}

        {current.id === "experience" && (
          <div className="flex flex-col gap-2">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <div
                key={exp.company}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-white">
                    {exp.role}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    {exp.period}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-zinc-300">
                  {exp.company} · {exp.location}
                </div>
                <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-zinc-400">
                  {exp.highlights.map((hl) => (
                    <li key={hl}>• {hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {current.id === "contact" && (
          <div className="flex flex-col gap-2.5">
            <p className="text-xs text-zinc-300">
              {PORTFOLIO_DATA.owner.availability}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-950"
              >
                {copied ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copied ? "Copied" : PORTFOLIO_DATA.owner.email}</span>
              </button>
              <a
                href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] text-zinc-200"
              >
                <Mail className="h-3 w-3" />
                <span>Mail</span>
              </a>
              <a
                href={PORTFOLIO_DATA.owner.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] text-zinc-200"
              >
                <GithubIcon className="h-3 w-3" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_DATA.owner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] text-zinc-200"
              >
                <LinkedinIcon className="h-3 w-3" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Pill Navigation */}
      <div className="pointer-events-auto flex items-center justify-between rounded-full border border-white/10 bg-zinc-950/80 p-1.5 shadow-lg shadow-black/30 backdrop-blur-xl">
        <button
          type="button"
          onClick={prevStop}
          disabled={activeStop === 0}
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-1.5">
          {SIGNBOARD_STOPS.map((stop) => (
            <span
              key={stop.id}
              className={`h-1.5 rounded-full transition-all ${
                stop.index === activeStop
                  ? "w-5 bg-white"
                  : "w-1.5 bg-white/25"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextStop}
          disabled={activeStop === SIGNBOARD_STOPS.length - 1}
          className="flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-950 disabled:opacity-30"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
