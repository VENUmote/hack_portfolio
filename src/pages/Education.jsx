import PageMeta from "../components/PageMeta.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { certifications, codingProfiles, education } from "../data.js";

export default function Education() {
  return (
    <main className="page-content section-wrap education-page">
      <PageMeta
        title="Education & Certifications — Mote Venu"
        description="Education, certifications, and coding profile usernames for Mote Venu."
      />
      <SectionHeading
        index="01"
        eyebrow="EDUCATION"
        title="A foundation for"
        accent="what comes next."
        description="Computer Science Engineering, followed by continued learning across data, programming, and databases."
      />
      <article className="education-card glass-card">
        <span className="card-index">B.TECH / {education.dates}</span>
        <h2>{education.institution}</h2>
        <p className="education-degree">{education.degree}</p>
        <div className="education-details">
          <span>{education.location}</span>
          <span>CGPA <strong>{education.cgpa}</strong></span>
        </div>
      </article>

      <section className="credentials-section">
        <div className="section-heading">
          <p className="eyebrow"><span className="section-number">02</span> CERTIFICATIONS</p>
          <h2>Learning, <span className="gradient-text">in practice.</span></h2>
        </div>
        <div className="certification-grid">
          {certifications.map(({ name, provider }, index) => (
            <article className="certification-card glass-card" key={name}>
              <span className="card-index">0{index + 1} / CERTIFICATION</span>
              <h3>{name}</h3>
              {provider && <p>{provider}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="coding-section">
        <div className="section-heading">
          <p className="eyebrow"><span className="section-number">03</span> CODING PROFILES</p>
          <h2>Places I <span className="gradient-text">practice.</span></h2>
        </div>
        <div className="coding-profile-grid">
          {codingProfiles.map(({ name, username }) => (
            <article className="coding-profile glass-card" key={name}>
              <span className="card-index">{name.toUpperCase()}</span>
              <strong>{username}</strong>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
