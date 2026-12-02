import PageMeta from "../components/PageMeta.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <main className="page-content section-wrap projects-page">
      <PageMeta
        title="Projects — Mote Venu"
        description="Software projects by Mote Venu: a multi-language compiler, an AI résumé builder, and a baby-name recommendation app."
      />
      <SectionHeading
        index="01"
        eyebrow="SELECTED WORK"
        title="Projects with"
        accent="purpose."
        description="Three applications built around code execution, career tools, and personalized recommendations."
      />
      <div className="project-grid">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </main>
  );
}
