export default function ProjectDetailsPanel({
  id,
  project,
  isExpanded,
  compactBody = false,
}) {
  return (
    <div
      id={id}
      className={`project-card-collapse ${isExpanded ? "is-open" : ""}`}
      aria-hidden={!isExpanded}
    >
      <div className="project-card-collapse-inner">
        <div className="project-card-expanded">
          {project.description && (
            <p
              className={`editorial-card-body ${compactBody ? "body-sm" : ""}`}
            >
              {project.description}
            </p>
          )}

          {project.features?.length > 0 && (
            <div className="project-detail-block">
              <span className="identity-meta-label">Key Features</span>
              <ul className="list-clean">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.learningObjectives?.length > 0 && (
            <div className="project-detail-block">
              <span className="identity-meta-label">Learning Objectives</span>
              <ul className="list-clean">
                {project.learningObjectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          {project.challengesAndSolutions?.map((item) => (
            <div className="project-detail-block" key={item.challenge}>
              <span className="identity-meta-label">
                Challenge &amp; Solution
              </span>
              <p className="body-sm text-secondary">
                <strong>Challenge:</strong> {item.challenge}
              </p>
              <p className="body-sm text-secondary">
                <strong>Solution:</strong> {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
