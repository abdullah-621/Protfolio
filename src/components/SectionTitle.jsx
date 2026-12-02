export default function SectionTitle({ kicker, title, subtitle, id }) {
  return (
    <header className="section-header">
      {kicker ? <span className="section-kicker">{kicker}</span> : null}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </header>
  );
}
