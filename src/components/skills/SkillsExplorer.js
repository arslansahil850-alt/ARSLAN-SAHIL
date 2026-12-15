"use client";

import { useEffect, useRef, useState } from "react";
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
  Search,
  X,
} from "lucide-react";
import SkillVideoBackground from "@/components/skills/SkillVideoBackground";
import { skillVideoPlaylists } from "@/data/skills";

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
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryTechnologies =
    activeCategory === "all"
      ? technologies
      : technologies.filter((tech) => tech.category === activeCategory);

  const visibleTechnologies = normalizedQuery
    ? categoryTechnologies.filter((tech) => {
        const searchableContent = [
          tech.name,
          tech.categoryLabel,
          tech.role,
          tech.purpose,
          tech.practicalUsage,
          ...tech.concepts,
          ...tech.relatedProjects,
          ...tech.connections,
        ]
          .join(" ")
          .toLowerCase();

        return searchableContent.includes(normalizedQuery);
      })
    : categoryTechnologies;

  function resetFilters() {
    setActiveCategory("all");
    setSearchQuery("");
  }

  return (
    <div className="stack-lg">
      <div className="skills-explorer-controls">
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter technologies by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            const count =
              category.id === "all"
                ? technologies.length
                : technologies.filter((tech) => tech.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                className={`filter-chip ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
              >
                <span>{category.label}</span>
                <span className="filter-chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="skills-search-field">
          <Search
            size={17}
            className="skills-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            className="skills-search-input"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search technologies, concepts, projects..."
            aria-label="Search technologies, concepts, and projects"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              className="skills-search-clear"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <span className="mono-meta text-muted skills-filter-summary" role="status">
          Showing {visibleTechnologies.length} of {technologies.length} technologies
        </span>
      </div>

      {visibleTechnologies.length === 0 ? (
        <div className="honest-note-box">
          <span className="eyebrow">NO MATCHING TECHNOLOGY</span>
          <h3 className="editorial-card-title">
            No skills match your current search and category.
          </h3>
          <p className="editorial-card-body">
            {normalizedQuery
              ? `No detailed entries matched "${searchQuery.trim()}"${
                  activeCategory !== "all"
                    ? ` in ${
                        categories.find((category) => category.id === activeCategory)?.label ||
                        "this category"
                      }`
                    : ""
                }.`
              : "No technologies match this category."}
          </p>
          <div className="action-row mt-sm">
            <button
              type="button"
              className="btn-primary"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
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
                {skillVideoPlaylists[tech.id] && (
                  <SkillVideoBackground sources={skillVideoPlaylists[tech.id]} />
                )}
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
      )}
    </div>
  );
}
