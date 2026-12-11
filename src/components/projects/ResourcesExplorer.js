"use client";

import { useState } from "react";
import { Download, Code2, FileText, Layers, BookOpen } from "lucide-react";

export default function ResourcesExplorer({ resources, resourceTracks }) {
  const [selectedResourceTrack, setSelectedResourceTrack] = useState("all");

  const filteredResources =
    selectedResourceTrack === "all"
      ? resources
      : resources.filter((item) => item.track === selectedResourceTrack);

  return (
    <div className="resource-hub-banner" id="educational-resources">
      <div className="split-12">
        <div className="col-span-7 stack-sm">
          <span className="eyebrow eyebrow-violet">
            <BookOpen size={14} aria-hidden="true" /> EDUCATIONAL RESOURCE ARCHITECTURE
          </span>
          <h2 className="section-title">
            Programming Cheat Sheets,{" "}
            <span>Guides &amp; Practice Materials</span>
          </h2>
          <p className="editorial-card-body">
            Expandable learning architecture built to host comprehensive frontend, backend, and full-stack materials—including cheat sheets, HTML/CSS/JS practice drills, visual diagrams, complete PDF tutorials, downloadable guides, source code examples, and challenge-solution walkthroughs.
          </p>
        </div>

        <div className="col-span-5 project-detail-block">
          <span className="identity-meta-label">Supported Resource Formats</span>
          <div className="chip-group">
            <span className="tag-pill tag-pill-cyan">PDF Tutorials</span>
            <span className="tag-pill tag-pill-blue">Cheat Sheets</span>
            <span className="tag-pill tag-pill-violet">Diagrams &amp; Images</span>
            <span className="tag-pill tag-pill-turquoise">Source Code</span>
            <span className="tag-pill">Practice Exercises</span>
            <span className="tag-pill">Challenges &amp; Solutions</span>
          </div>
        </div>
      </div>

      <div
        className="filter-bar"
        role="group"
        aria-label="Filter educational resources by track"
      >
        {resourceTracks.map((track) => {
          const isActive = selectedResourceTrack === track.id;
          return (
            <button
              key={track.id}
              type="button"
              className={`filter-chip ${isActive ? "active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setSelectedResourceTrack(track.id)}
            >
              {track.label}
            </button>
          );
        })}
      </div>

      <div className="grid-3">
        {filteredResources.map((item) => (
          <article className="editorial-card editorial-card-lowest" key={item.id}>
            <div className="stack-sm">
              <div className="editorial-card-header">
                <span className="eyebrow eyebrow-violet">
                  {item.track} {"//"} {item.format}
                </span>
                <span className="status-badge status-planned">{item.status}</span>
              </div>

              <h3 className="editorial-card-title title-sm">{item.title}</h3>
              <p className="editorial-card-body body-sm">{item.description}</p>

              <div className="chip-group">
                {item.topics.map((topic) => (
                  <span className="skill-tag" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>

              <div className="project-detail-block">
                <span className="identity-meta-label">Focus Note</span>
                <p className="body-sm text-secondary">{item.challengeNote}</p>
              </div>
            </div>

            <div className="editorial-card-footer">
              {item.fileUrl ? (
                <a href={item.fileUrl} download className="btn-primary">
                  <Download size={14} aria-hidden="true" />
                  Download File
                </a>
              ) : (
                <span className="inline-meta mono-meta text-muted">
                  <FileText size={14} aria-hidden="true" />
                  Asset slot configured for release
                </span>
              )}

              {item.sourceUrl ? (
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  <Code2 size={14} aria-hidden="true" />
                  Source
                </a>
              ) : (
                <span className="inline-meta mono-meta text-accent">
                  <Layers size={14} aria-hidden="true" />
                  {item.assetTypes.join(" · ")}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
