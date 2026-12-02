import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";

const navigationItems = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Mote Venu, home">mv<span>.</span></Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav className={`navigation${menuOpen ? " open" : ""}`} id="primary-navigation" aria-label="Main navigation">
        {navigationItems.map(({ label, to, end }) => (
          <NavLink
            key={to}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            to={to}
            end={end}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <a className="nav-resume magic-trigger" href="/assets/Mote_Venu_SDE_Resume.pdf" target="_blank" rel="noopener noreferrer">
          Résumé <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <Link className="wordmark footer-mark" to="/" aria-label="Back to home">mv<span>.</span></Link>
      <p>Built with curiosity <span aria-hidden="true">✳</span> © {new Date().getFullYear()} Mote Venu</p>
      <Link className="back-to-top" to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        BACK TO TOP <span aria-hidden="true">↑</span>
      </Link>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="scroll-to-top magic-trigger"
          type="button"
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <ScrollToTop />
    </>
  );
}
