import Image from "next/image";
import { stripProtocol } from "@/lib/format";

function formatFrameDomain(project) {
  if (project.liveUrl) {
    return stripProtocol(project.liveUrl);
  }
  if (project.url && /^https?:\/\//.test(project.url) && project.status === "Completed") {
    return stripProtocol(project.url);
  }
  return project.platform || "Development Environment";
}

export default function ProjectVisualFrame({
  project,
  labelPrefix = "PROJECT",
  badge = "",
  footerLabel = "",
}) {
  const domain = formatFrameDomain(project);
  const index = `${labelPrefix} ${String(project.id).padStart(2, "0")}${badge ? ` · ${badge}` : ""}`;

  if (project.screenshot) {
    return (
      <div className="project-visual-frame has-screenshot">
        <Image
          src={project.screenshot}
          alt={`${project.name} preview screenshot`}
          fill
          unoptimized
          sizes="(max-width: 720px) 100vw, 50vw"
          className="project-visual-screenshot"
        />
      </div>
    );
  }

  return (
    <div className="project-visual-frame">
      <div className="project-visual-grid-bg" aria-hidden="true" />

      <div className="project-visual-top">
        <div className="project-visual-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="project-visual-domain">{domain}</span>
      </div>

      <div className="project-visual-center">
        <span className="project-visual-index">{index}</span>
        <h3 className="project-visual-name">{project.name}</h3>
        {project.tagline && (
          <span className="body-sm text-secondary">{project.tagline}</span>
        )}
      </div>

      <div className="project-visual-top">
        <span className="tag-pill tag-pill-cyan">{project.platform}</span>
        {(footerLabel || project.status) && (
          <span className="mono-meta text-muted">
            {footerLabel || project.status}
          </span>
        )}
      </div>
    </div>
  );
}
