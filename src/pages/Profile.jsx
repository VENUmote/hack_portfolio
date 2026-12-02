import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import ResumeLinks from "../components/ResumeLinks.jsx";
import SkillMark from "../components/SkillMark.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { resumeData, skills, softSkills } from "../data.js";

export default function Profile() {
  return (
    <main className="page-content section-wrap">
      <PageMeta
        title="About Mote Venu — Software Developer"
        description="Professional profile and technical skills for Mote Venu, Computer Science Engineering graduate."
      />
      <SectionHeading index="01" eyebrow="PROFILE" title="Computer science roots." accent="A builder’s mindset." />
      <section className="profile-summary glass-card">
        <p>{resumeData.summary}</p>
        <p>Project work includes a multi-language compiler, an AI-powered résumé builder, and a chatbot-based baby-name recommendation application.</p>
        <div className="profile-summary-actions">
          <a className="text-link magic-trigger" href={resumeData.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          <ResumeLinks compact />
        </div>
      </section>

      <section className="skills-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="eyebrow"><span className="section-number">02</span> TECHNICAL SKILLS</p>
          <h2 id="skills-title">Tools, concepts &amp; <span className="gradient-text">foundations.</span></h2>
        </div>
        <div className="skill-grid skill-grid-detailed">
          {skills.map((group, index) => (
            <article className="skill-card glass-card" key={group.category}>
              <span className="card-index">{String(index + 1).padStart(2, "0")} / {group.category.toUpperCase()}</span>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    <SkillMark name={skill} />
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="soft-skills">
          <span className="soft-skills-label">PROFESSIONAL STRENGTHS</span>
          {softSkills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="profile-education glass-card">
        <div>
          <p className="eyebrow"><span className="section-number">03</span> EDUCATION</p>
          <h2>Built on a <span className="gradient-text">strong foundation.</span></h2>
          <p>B.Tech in Computer Science and Engineering<br />CMR Institute of Technology · 2022–2025</p>
        </div>
        <Link className="button button-quiet magic-trigger" to="/education">Education &amp; certifications <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
