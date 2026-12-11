"use client";

import { useState } from "react";
import {
  Code2,
  Palette,
  Braces,
  Layers,
  Server,
  Terminal,
  GitBranch,
  Globe,
  Sparkles,
  Link2,
  FolderGit2,
} from "lucide-react";

const techIconMap = {
  html5: Code2,
  css3: Palette,
  javascript: Braces,
  reactjs: Layers,
  nodejs: Server,
  expressjs: Terminal,
  git: GitBranch,
  github: FolderGit2,
  vscode: Code2,
  vercel: Globe,
  netlify: Globe,
  chatgpt: Sparkles,
};

const accentPillMap = {
  cyan: "tag-pill tag-pill-cyan",
  blue: "tag-pill tag-pill-blue",
  violet: "tag-pill tag-pill-violet",
  turquoise: "tag-pill tag-pill-turquoise",
};

const iconBoxMap = {
  cyan: "card-icon-box",
  blue: "card-icon-box card-icon-box-blue",
  violet: "card-icon-box card-icon-box-violet",
  turquoise: "card-icon-box card-icon-box-turquoise",
};

export default function SkillsExplorer({ categories, technologies }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleTechnologies =
    activeCategory === "all"
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory);

  return (
    <div className="stack-lg">
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter technologies by category"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              className={`filter-chip ${isActive ? "active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="stack-md">
        {visibleTechnologies.map((tech, index) => {
          const Icon = techIconMap[tech.id] || Code2;
          const badgeClass = accentPillMap[tech.accent] || "tag-pill";
          const iconClass = iconBoxMap[tech.accent] || "card-icon-box";

          return (
            <article
              key={tech.id}
              id={tech.id}
              className="skill-showcase-card"
            >
              <div className="stack-md">
                <div className="editorial-card-header">
                  <div className="inline-meta">
                    <span className={iconClass} aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div className="stack-xs">
                      <span className="eyebrow">
                        {String(index + 1).padStart(2, "0")} {"//"} {tech.categoryLabel}
                      </span>
                      <h3 className="editorial-card-title title-lg">{tech.name}</h3>
                    </div>
                  </div>
                  <span className={badgeClass}>{tech.role}</span>
                </div>

                <div className="stack-xs">
                  <span className="identity-meta-label">Purpose</span>
                  <p className="editorial-card-body">{tech.purpose}</p>
                </div>

                <div className="stack-xs">
                  <span className="identity-meta-label">Practical Usage</span>
                  <p className="editorial-card-body">{tech.practicalUsage}</p>
                </div>
              </div>

              <div className="skill-meta-panel">
                <div className="stack-xs">
                  <span className="identity-meta-label">Relevant Concepts</span>
                  <ul className="list-clean">
                    {tech.concepts.map((concept) => (
                      <li key={concept}>{concept}</li>
                    ))}
                  </ul>
                </div>

                <div className="stack-xs">
                  <span className="identity-meta-label">Related Projects</span>
                  <div className="chip-group">
                    {tech.relatedProjects.map((projectName) => (
                      <span className="skill-tag" key={projectName}>
                        {projectName}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="stack-xs">
                  <span className="identity-meta-label inline-meta">
                    <Link2 size={12} aria-hidden="true" /> Technology Connections
                  </span>
                  <div className="chip-group">
                    {tech.connections.map((connected) => (
                      <span className={badgeClass} key={connected}>
                        {connected}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
