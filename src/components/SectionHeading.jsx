export default function SectionHeading({ index, eyebrow, title, accent, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        {index && <span className="section-number">{index}</span>}
        {eyebrow}
      </p>
      <h1>{title}{accent && <> <span className="gradient-text">{accent}</span></>}</h1>
      {description && <p className="section-aside">{description}</p>}
    </div>
  );
}
