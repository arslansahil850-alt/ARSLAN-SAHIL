"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Globe, Code2, Layers, Target, ArrowUpRight, ShieldCheck } from "lucide-react";

const iconByCategory = {
  personal: Award,
  development: Code2,
  published: Globe,
  technical: Layers,
  learning: ShieldCheck,
  future: Target,
};

const statusBadgeMap = {
  Completed: "status-badge status-completed",
  "In progress": "status-badge status-in-progress",
  Ongoing: "status-badge status-learning",
  Planned: "status-badge status-planned",
};

export default function AchievementsExplorer({
  categories,
  milestones,
  certificates,
  certificateSlotConfig,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleMilestones =
    selectedCategory === "all"
      ? milestones
      : milestones.filter((item) => item.category === selectedCategory);

  return (
    <div className="stack-xl">
      <div className="stack-md">
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter milestones by category"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-chip ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid-3">
          {visibleMilestones.map((item) => {
            const Icon = iconByCategory[item.category] || Award;
            const badgeClass =
              statusBadgeMap[item.status] || "status-badge status-unpublished";
            const cardAccent =
              item.status === "Planned"
                ? "editorial-card editorial-card-dashed"
                : "editorial-card";

            return (
              <article className={cardAccent} key={item.id}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <div className="stack-xs">
                      <span className="milestone-number">{item.number}</span>
                      <span className="eyebrow">{item.categoryLabel}</span>
                    </div>
                    <span className="card-icon-box" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>

                  <h3 className="editorial-card-title title-sm">{item.title}</h3>
                  <p className="editorial-card-body body-sm">{item.description}</p>
                </div>

                <div className="editorial-card-footer">
                  <span className={badgeClass}>{item.status}</span>
                  {item.external ? (
                    <a
                      href={item.relatedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-action-link"
                    >
                      {item.relatedLabel} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={item.relatedLink} className="inline-action-link">
                      {item.relatedLabel} <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="honest-note-box">
        <div className="editorial-card-header">
          <div className="stack-xs">
            <span className="eyebrow">CERTIFICATES WHEN AVAILABLE</span>
            <h2 className="editorial-card-title">{certificateSlotConfig.title}</h2>
            <p className="mono-meta text-accent">{certificateSlotConfig.subtitle}</p>
          </div>
          <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
            <ShieldCheck size={20} />
          </span>
        </div>

        <p className="editorial-card-body">{certificateSlotConfig.description}</p>

        {certificates.length > 0 ? (
          <div className="grid-2 mt-sm">
            {certificates.map((cert) => (
              <article className="editorial-card editorial-card-lowest" key={cert.id}>
                <div className="stack-xs">
                  <span className="eyebrow">{cert.issuer}</span>
                  <h3 className="editorial-card-title title-sm">{cert.title}</h3>
                  {cert.date && (
                    <span className="mono-meta text-muted">{cert.date}</span>
                  )}
                </div>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-action-link"
                  >
                    Verify Credential <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="chip-group mt-sm">
            <span className="tag-pill tag-pill-cyan">Zero Fabricated Credentials</span>
            <span className="tag-pill tag-pill-violet">Expandable Certificates Schema Ready</span>
          </div>
        )}
      </div>
    </div>
  );
}
