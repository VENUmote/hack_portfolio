import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";

export default function NotFound() {
  return (
    <main className="page-content section-wrap not-found">
      <PageMeta title="Page not found — Mote Venu" description="The page you requested could not be found." />
      <p className="eyebrow"><span className="section-number">404</span> LOST IN THE CONSTELLATION</p>
      <h1>This page<br /><span className="gradient-text">isn’t here.</span></h1>
      <Link className="button button-primary magic-trigger" to="/">Return home <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
