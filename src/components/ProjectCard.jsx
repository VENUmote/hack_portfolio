import { Link } from "react-router-dom";
import ProjectVisual from "./ProjectVisual.jsx";

export default function ProjectCard({ project, index }) {
  return (
    <article className={`project-card glass-card${index === 0 ? " project-featured" : ""}`}>
      <ProjectVisual art={project.art} />
      <div className="project-info">
        <div className="project-meta">
          <span>PROJECT {String(index + 1).padStart(2, "0")} — {project.category.toUpperCase()}</span>
          <span className="project-arrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h2>{project.name}</h2>
        <p>{project.summary}</p>
        <div className="tag-list">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <Link className="text-link project-link magic-trigger" to={`/projects/${project.slug}`}>
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
