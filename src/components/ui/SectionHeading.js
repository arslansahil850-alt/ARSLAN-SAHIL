export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  accent = "",
}) {
  const eyebrowClass = accent ? `eyebrow eyebrow-${accent}` : "eyebrow";

  return (
    <div className="section-heading">
      <span className={eyebrowClass}>{eyebrow}</span>
      <h2 className="section-title">
        {title} {highlight && <span>{highlight}</span>}
      </h2>
      {description && <p className="section-subtitle">{description}</p>}
    </div>
  );
}
