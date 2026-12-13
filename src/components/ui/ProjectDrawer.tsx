"use client";

import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { useNavigationStore } from "@/store/useNavigationStore";

export function ProjectDrawer() {
  const selectedProject = useNavigationStore((s) => s.selectedProject);
  const setSelectedProject = useNavigationStore((s) => s.setSelectedProject);

  if (!selectedProject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={() => setSelectedProject(null)}
    >
      <div
        data-scrollable="true"
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-950/95 p-6 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-zinc-400">
              Project Case Study
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {selectedProject.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Close project details"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {selectedProject.metrics && (
          <div className="mt-3 inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
            {selectedProject.metrics}
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {selectedProject.description}
        </p>

        <div className="mt-5">
          <div className="mb-2 text-xs font-medium text-zinc-500">
            Technologies
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selectedProject.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {selectedProject.liveUrl && (
            <a
              href={selectedProject.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {selectedProject.githubUrl && (
            <a
              href={selectedProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-100 transition hover:bg-white/10"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
