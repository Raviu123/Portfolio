"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

export function Fallback2DView() {
  const setSelectedProject = useNavigationStore((s) => s.setSelectedProject);

  return (
    <main className="relative z-10 min-h-screen bg-[#09090b] px-5 pb-24 pt-28 text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-16">
        {/* Intro */}
        <section className="space-y-4">
          <div className="text-xs font-medium text-zinc-400">
            {PORTFOLIO_DATA.owner.location}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {PORTFOLIO_DATA.owner.name}
          </h1>
          <p className="text-base font-medium text-zinc-300 sm:text-lg">
            {PORTFOLIO_DATA.owner.role}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {PORTFOLIO_DATA.owner.bio}
          </p>
        </section>

        <hr className="border-white/[0.08]" />

        {/* Skills */}
        <section className="space-y-5">
          <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Skills & Craft
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5"
              >
                <div className="text-sm font-medium text-white">
                  {group.category}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-5">
          <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Selected Work
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {PORTFOLIO_DATA.projects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedProject(proj)}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5 text-left transition hover:border-white/20 hover:bg-zinc-900/70"
              >
                <div>
                  <h3 className="text-sm font-medium text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {proj.tagline}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-white">
                  <span>View details</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-5">
          <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Experience
          </h2>
          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-zinc-900/40">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <div key={exp.company} className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-medium text-white">
                    {exp.role}{" "}
                    <span className="font-normal text-zinc-400">
                      at {exp.company}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-500">
                    {exp.period} · {exp.location}
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Achievements */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5">
            <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Education
            </h2>
            <div className="mt-3 text-sm font-medium text-white">
              {PORTFOLIO_DATA.owner.education.degree}
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              {PORTFOLIO_DATA.owner.education.school}
            </div>
            <div className="mt-2 text-xs text-zinc-500">
              {PORTFOLIO_DATA.owner.education.period} ·{" "}
              {PORTFOLIO_DATA.owner.education.grade}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5">
            <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Achievements
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
              {PORTFOLIO_DATA.owner.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 sm:p-8">
          <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Contact
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg">
            {PORTFOLIO_DATA.owner.availability}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={`mailto:${PORTFOLIO_DATA.owner.email}`}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{PORTFOLIO_DATA.owner.email}</span>
            </a>
            <a
              href={PORTFOLIO_DATA.owner.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_DATA.owner.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
