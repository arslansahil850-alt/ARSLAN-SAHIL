export default function CtaBanner({
  eyebrow,
  title,
  highlight,
  description,
  children,
}) {
  return (
    <div className="cta-banner">
      <div className="cta-banner-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title">
          {title} {highlight && <span>{highlight}</span>}
        </h2>
        <p className="editorial-card-body">{description}</p>
      </div>

      <div className="cta-banner-actions">{children}</div>
    </div>
  );
}
