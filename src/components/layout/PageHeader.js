export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  pills = [],
  aside = null,
}) {
  return (
    <section className="page-hero">
      <div className={`container ${aside ? "page-hero-grid" : ""}`}>
        <div className="page-hero-inner subtle-reveal">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-display-title">
            {title} {highlight && <span>{highlight}</span>}
          </h1>
          <p className="page-lead">{description}</p>
          {pills.length > 0 && (
            <div className="page-hero-pills">
              {pills.map((pill) => (
                <span className="tag-pill tag-pill-cyan" key={pill}>
                  {pill}
                </span>
              ))}
            </div>
          )}
        </div>

        {aside && <div className="page-hero-aside subtle-reveal">{aside}</div>}
      </div>
    </section>
  );
}
