"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import type { ProjectCase } from "@/lib/types";

function extractDomain(category: string): string {
  return category.split("·")[0]?.trim() || "Systems";
}

export function ProjectShowcase({ projects }: { projects: ProjectCase[] }) {
  const [selectedDomain, setSelectedDomain] = useState<string>("All");

  const domains = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => extractDomain(p.category))));
    return ["All", ...unique];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (selectedDomain === "All") return projects;
    return projects.filter((p) => extractDomain(p.category) === selectedDomain);
  }, [projects, selectedDomain]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by domain">
        {domains.map((domain) => {
          const active = selectedDomain === domain;
          return (
            <button
              key={domain}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDomain(domain)}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all border ${
                active
                  ? "bg-[#F4F4F5] text-[#09090B] border-[#F4F4F5] font-medium"
                  : "bg-[#111113] text-[#A1A1AA] border-white/[0.08] hover:border-white/25 hover:text-[#F4F4F5]"
              }`}
            >
              {domain}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project, idx) => (
          <article
            key={project.id}
            className="group rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-7 space-y-5 flex flex-col justify-between transition-all duration-300 hover:border-[#E5A93C]/40 hover:bg-[#141417]"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#E5A93C]">
                    {project.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F5] tracking-tight">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#71717A] border border-white/[0.08] rounded-full px-2.5 py-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {project.summary}
              </p>

              <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/[0.06] bg-[#09090B] p-4 text-xs">
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#71717A]">
                    Challenge:{" "}
                  </span>
                  <span className="text-[#D4D4D8]">{project.problem_statement}</span>
                </div>
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#71717A]">
                    Execution:{" "}
                  </span>
                  <span className="text-[#D4D4D8]">{project.solution}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                {project.pipeline_stages.map((stage, stageIdx) => (
                  <span key={stage} className="inline-flex items-center gap-1.5">
                    <span className="rounded-md border border-[#E5A93C]/20 bg-[#E5A93C]/[0.07] px-2 py-0.5 text-[#F3CF7A]">
                      {stage}
                    </span>
                    {stageIdx < project.pipeline_stages.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-[#52525B]" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>

              <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                {project.key_features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E5A93C]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#71717A]">
                <span>{project.verification_status}</span>
                <div className="flex items-center gap-3">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#E5A93C] hover:underline"
                    >
                      GitHub
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {project.live_demo_url && (
                    <a
                      href={project.live_demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#E5A93C] hover:underline"
                    >
                      Live Demo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
