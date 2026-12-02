import { Link, Navigate, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import ProjectVisual from "../components/ProjectVisual.jsx";
import { projects } from "../data.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <main className="page-content section-wrap project-detail-page">
      <PageMeta
        title={`${project.name} — Mote Venu`}
        description={project.summary}
      />
      <Link className="text-link back-link magic-trigger" to="/projects"><span aria-hidden="true">←</span> All projects</Link>
      <div className="project-detail-heading">
        <p className="eyebrow"><span className="section-number">PROJECT</span> {project.category.toUpperCase()}</p>
        <h1>{project.name}<span className="accent-period">.</span></h1>
        <p className="project-detail-summary">{project.summary}</p>
      </div>
      <ProjectVisual art={project.art} />
      <section className="project-detail-content glass-card" aria-labelledby="project-overview">
        <div>
          <p className="eyebrow"><span className="section-number">OVERVIEW</span></p>
          <h2 id="project-overview">What it does</h2>
          <p>{project.details}</p>
        </div>
        <div>
          <p className="eyebrow"><span className="section-number">HIGHLIGHTS</span></p>
          <ul className="project-highlights">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      </section>
      <div className="tag-list project-detail-tags">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <Link className="button button-quiet magic-trigger" to="/projects">Back to all projects <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
