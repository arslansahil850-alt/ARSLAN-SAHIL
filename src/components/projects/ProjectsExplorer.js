"use client";

import { useState, useEffect } from "react";
import ProjectVisualFrame from "@/components/ui/ProjectVisualFrame";
import ProjectDetailsPanel from "@/components/projects/ProjectDetailsPanel";
import SectionHeading from "@/components/ui/SectionHeading";
import { stripProtocol } from "@/lib/format";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from "lucide-react";

const statusClassMap = {
  Completed: "status-badge status-completed",
  "In progress": "status-badge status-in-progress",
  "Learning project": "status-badge status-learning",
  Unpublished: "status-badge status-unpublished",
  Planned: "status-badge status-planned",
};

function matchesCategory(project, categoryId) {
  if (categoryId === "all") {
    return true;
  }
  return Array.isArray(project.categories) && project.categories.includes(categoryId);
}

function matchesSearchQuery(project, normalizedQuery, categoryLabelMap) {
  if (!normalizedQuery) {
    return true;
  }

  const categoryTerms = (project.categories || []).flatMap((catId) => {
    const label = categoryLabelMap.get(catId);
    return label ? [catId, label] : [catId];
  });

  const searchableValues = [
    project.name,
    project.description,
    ...(project.technologies || []),
    ...categoryTerms,
  ];

  return searchableValues.some(
    (value) =>
      typeof value === "string" &&
      value.toLowerCase().includes(normalizedQuery)
  );
}

function ProjectCard({ project, index, isExpanded, onToggleDetails }) {
  const isInteractive = project.section === "interactive";
  const statusClass =
    statusClassMap[project.status] || "status-badge status-completed";
  const hasDetails =
    Boolean(project.description) ||
    Boolean(project.features?.length) ||
    Boolean(project.learningObjectives?.length) ||
    Boolean(project.challengesAndSolutions?.length);
  const detailsId = `project-details-${project.id}`;

  return (
    <article
      className={`editorial-card ${isInteractive ? "interactive-project-card" : ""}`}
    >
      <div>
        <div className="stack-md">
          <ProjectVisualFrame
            project={project}
            labelPrefix={isInteractive ? "APP" : "PROJECT"}
          />

          <div className="editorial-card-header">
            <span className="project-number">
              {isInteractive ? "INTERACTIVE" : "PROJECT"}{" "}
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={statusClass}>{project.status}</span>
          </div>

          <h3
            className={`editorial-card-title ${isInteractive ? "title-sm" : ""}`}
          >
            {project.name}
          </h3>

          <div className="chip-group">
            {project.technologies.map((tech) => (
              <span className="skill-tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {hasDetails && (
          <ProjectDetailsPanel
            id={detailsId}
            project={project}
            isExpanded={isExpanded}
            compactBody={isInteractive}
          />
        )}
      </div>

      <div className="editorial-card-footer">
        <div className="action-row">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live Demo <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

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

          {hasDetails && (
            <button
              type="button"
              className="btn-ghost"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => onToggleDetails(project.id)}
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
          )}
        </div>

        {isInteractive && project.liveUrl && (
          <span className="mono-meta text-muted">
            {stripProtocol(project.liveUrl)}
          </span>
        )}
      </div>
    </article>
  );
}

export default function ProjectsExplorer({ projects, categories }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) {
      return;
    }

    function updateHeaderHeight() {
      const height = Math.ceil(header.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty(
          "--navbar-height",
          `${height}px`
        );
      }
    }

    updateHeaderHeight();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const categoryLabelMap = new Map(
    categories.map((cat) => [cat.id, cat.label])
  );
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = selectedCategory === "all" && !normalizedQuery;

  const getCategoryCount = (categoryId) =>
    projects.filter((project) => matchesCategory(project, categoryId)).length;

  const filteredProjects = projects.filter(
    (project) =>
      matchesCategory(project, selectedCategory) &&
      matchesSearchQuery(project, normalizedQuery, categoryLabelMap)
  );

  const frontendProjects = filteredProjects.filter(
    (project) => project.section !== "interactive"
  );
  const interactiveProjects = filteredProjects.filter(
    (project) => project.section === "interactive"
  );

  function toggleDetails(projectId) {
    setExpandedId((prev) => (prev === projectId ? null : projectId));
  }

  return (
    <div className="stack-xl">
      <div className="projects-filter-sticky">
        <div className="projects-search-row">
          <div className="projects-search-field">
            <Search
              size={17}
              className="projects-search-icon"
              aria-hidden="true"
            />
            <input
              type="search"
              className="projects-search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects by name or technology..."
              aria-label="Search projects by name or technology"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                className="projects-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          <span className="mono-meta text-muted projects-filter-summary">
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </div>

        <div className="stack-xs">
          <span className="eyebrow">FILTER BY CATEGORY</span>
          <div
            className="filter-bar"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-chip ${isActive ? "active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="filter-chip-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="honest-note-box">
          <span className="eyebrow">NO MATCHING BUILDS</span>
          <h3 className="editorial-card-title">
            No projects match your current filter or search.
          </h3>
          <p className="editorial-card-body">
            {normalizedQuery
              ? `No curated projects matched "${searchQuery.trim()}"${
                  selectedCategory !== "all"
                    ? ` in ${categoryLabelMap.get(selectedCategory) || selectedCategory}`
                    : ""
                }.`
              : "No projects match this category yet."}
          </p>
          <div className="action-row mt-sm">
            {normalizedQuery && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </button>
            )}
            {selectedCategory !== "all" && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelectedCategory("all")}
              >
                Show All Projects
              </button>
            )}
          </div>
        </div>
      ) : isDefaultView ? (
        <div className="stack-xl">
          <div className="grid-2 projects-grid">
            {frontendProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isExpanded={expandedId === project.id}
                onToggleDetails={toggleDetails}
              />
            ))}
          </div>

          {interactiveProjects.length > 0 && (
            <div className="stack-md" id="interactive-projects">
              <SectionHeading
                eyebrow={"03 // INTERACTIVE PROJECTS"}
                title="Interactive Web Apps &"
                highlight="Browser Utilities"
                description="Focused single-purpose web applications built with vanilla JavaScript, CSS3, and responsive browser interfaces."
                accent="turquoise"
              />

              <div className="grid-2 projects-grid">
                {interactiveProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    isExpanded={expandedId === project.id}
                    onToggleDetails={toggleDetails}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid-2 projects-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isExpanded={expandedId === project.id}
              onToggleDetails={toggleDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
}
