import { lazy, Suspense, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import MagicAtmosphere from "./components/MagicAtmosphere.jsx";
import SiteLayout from "./components/SiteLayout.jsx";

const Contact = lazy(() => import("./pages/Contact.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const Home = lazy(() => import("./pages/Home.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));

export default function App() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      else window.scrollTo({ top: 0, behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname, reduceMotion]);

  return (
    <>
      <MagicAtmosphere />
      <SiteLayout>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="route-transition"
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <Suspense fallback={<div className="route-loading" role="status">Finding the next page…</div>}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<Profile />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/education" element={<Education />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </SiteLayout>
    </>
  );
}
