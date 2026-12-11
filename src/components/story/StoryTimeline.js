"use client";

import { useState } from "react";
import { Compass, Code2, Layers, Server, Palette, TrendingUp, Cpu, BookOpen, Target, Sparkles } from "lucide-react";

const chapterIcons = {
  "01": Compass,
  "02": Cpu,
  "03": Code2,
  "04": Palette,
  "05": Layers,
  "06": Server,
  "07": Sparkles,
  "08": Code2,
  "09": BookOpen,
  "10": Compass,
  "11": Target,
  "12": TrendingUp,
};

export default function StoryTimeline({ phases, chapters }) {
  const [activePhase, setActivePhase] = useState("all");

  const visibleChapters =
    activePhase === "all"
      ? chapters
      : chapters.filter((chapter) => chapter.phase === activePhase);

  return (
    <div className="stack-lg">
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter story chapters by phase"
      >
        {phases.map((phase) => {
          const isActive = activePhase === phase.id;
          return (
            <button
              key={phase.id}
              type="button"
              className={`filter-chip ${isActive ? "active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setActivePhase(phase.id)}
            >
              {phase.label}
            </button>
          );
        })}
      </div>

      <div className="timeline-spine">
        {visibleChapters.map((chapter) => {
          const Icon = chapterIcons[chapter.number] || Compass;

          return (
            <article className="timeline-spine-item" key={chapter.number}>
              <div className="stack-md">
                <div className="editorial-card-header">
                  <div className="inline-meta">
                    <span className="card-icon-box" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="stack-xs">
                      <span className="eyebrow">
                        CHAPTER {chapter.number} {"//"} {chapter.tag}
                      </span>
                      <h3 className="editorial-card-title">{chapter.title}</h3>
                    </div>
                  </div>
                  <span className="tag-pill">
                    {chapter.timeframe || "Milestone Slot"}
                  </span>
                </div>

                <p className="editorial-card-body">{chapter.description}</p>

                <div className="project-detail-block">
                  <span className="identity-meta-label">Key Reflection</span>
                  <p className="body-sm text-secondary">{chapter.takeaway}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
