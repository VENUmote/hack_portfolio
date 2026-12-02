import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ResumeLinks from "../components/ResumeLinks.jsx";
import { projects, resumeData } from "../data.js";
import TypingText from "../components/TypingText.jsx";

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orbit orbit-outer" />
      <div className="orbit orbit-middle" />
      <div className="orbit orbit-inner" />
      <div className="orbit-node node-top" />
      <div className="orbit-node node-side" />
      <div className="orb-core"><span>mv</span><i /></div>
      <div className="art-label label-top"><span className="label-dot" /> ALWAYS LEARNING</div>
      <div className="art-label label-bottom">IDEAS <span>×</span> ENGINEERING</div>
      <div className="float-star star-a">✳</div>
      <div className="float-star star-b">✧</div>
      <div className="float-star star-c">✦</div>
      <div className="art-coordinate">COMPUTER SCIENCE<br />ENGINEERING GRADUATE</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <PageMeta
        title="Mote Venu — Software Developer"
        description="Mote Venu, Computer Science Engineering graduate in Hyderabad. Explore software projects, skills, education, and contact details."
      />
      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="eyebrow"><span className="status-dot" /> ENTRY-LEVEL SOFTWARE DEVELOPER <span className="eyebrow-index">— HYDERABAD, INDIA</span></div>
            <h1 id="hero-title">Ideas into<br />useful software<span className="accent-period">.</span></h1>
            <p className="hero-role"><TypingText /></p>
            <p className="hero-description">
              I’m <strong>{resumeData.name}</strong>, a Computer Science Engineering graduate with a foundation in software development and a curiosity for solving practical problems.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary magic-trigger" to="/projects">Explore my projects <span aria-hidden="true">↗</span></Link>
              <Link className="button button-quiet magic-trigger" to="/about">Get to know me <span aria-hidden="true">→</span></Link>
            </div>
            <ResumeLinks compact />
            <div className="hero-note"><span className="note-line" /><span>Java · Python · C · SQL</span></div>
          </motion.div>
          <HeroArtwork />
          <Link className="scroll-cue" to="/about" aria-label="Explore the profile"><span /> SCROLL TO EXPLORE</Link>
        </section>

        <section className="home-profile section-wrap section-spacing" aria-labelledby="home-profile-title">
          <div className="home-profile-copy">
            <p className="eyebrow"><span className="section-number">01</span> THE DEVELOPER</p>
            <h2 id="home-profile-title">A strong foundation.<br /><span className="gradient-text">A curious mind.</span></h2>
          </div>
          <div className="home-profile-detail">
            <p>{resumeData.summary}</p>
            <Link className="text-link magic-trigger" to="/about">More about Mote <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="home-projects section-wrap section-spacing" aria-labelledby="home-projects-title">
          <div className="projects-top">
            <div className="section-heading">
              <p className="eyebrow"><span className="section-number">02</span> SELECTED WORK</p>
              <h2 id="home-projects-title">Projects with <span className="gradient-text">purpose.</span></h2>
            </div>
            <Link className="text-link magic-trigger" to="/projects">All projects <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
        </section>

        <section className="home-contact section-wrap section-spacing">
          <div className="contact-panel glass-card">
            <div className="contact-orbit" aria-hidden="true"><span /><i /></div>
            <p className="eyebrow"><span className="section-number">03</span> LET’S CONNECT</p>
            <h2>Ready for the<br /><span className="gradient-text">next opportunity.</span></h2>
            <p className="contact-description">Open to opportunities and conversations about building useful software.</p>
            <Link className="button button-primary magic-trigger" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
    </>
  );
}
