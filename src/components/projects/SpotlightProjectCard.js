"use client";

import { useState } from "react";
import ProjectVisualFrame from "@/components/ui/ProjectVisualFrame";
import ProjectDetailsPanel from "@/components/projects/ProjectDetailsPanel";
import { stripProtocol } from "@/lib/format";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

export default function SpotlightProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `spotlight-details-${project.id}`;

  return (
    <article className="project-spotlight">
      <ProjectVisualFrame
        project={project}
        badge="SPOTLIGHT"
        footerLabel="Live Deployment"
      />

      <div className="project-spotlight-body">
        <div>
          <div className="stack-sm">
            <div className="editorial-card-header">
              <span className="eyebrow">FEATURED PROJECT 01</span>
              <span className="status-badge status-completed">
                {project.status}
              </span>
            </div>
            <h3 className="section-title title-lg">{project.name}</h3>
            <div className="chip-group">
              {project.technologies.map((tech) => (
                <span className="skill-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <ProjectDetailsPanel
            id={detailsId}
            project={project}
            isExpanded={isExpanded}
          />
        </div>

        <div className="editorial-card-footer">
          <div className="action-row">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live Demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              className="btn-ghost"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? (
                <>
                  Hide Details <ChevronUp size={15} aria-hidden="true" />
                </>
              ) : (
                <>
                  View Details <ChevronDown size={15} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          <span className="mono-meta text-muted">
            {stripProtocol(project.liveUrl)} · Hosted on {project.platform}
          </span>
        </div>
      </div>
    </article>
  );
}
