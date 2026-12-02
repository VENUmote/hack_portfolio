import {
  siC,
  siCss,
  siDjango,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siPython,
  siSqlite
} from "simple-icons";

const brandMarks = {
  C: siC,
  CSS: siCss,
  Django: siDjango,
  Git: siGit,
  GitHub: siGithub,
  HTML: siHtml5,
  JavaScript: siJavascript,
  "MongoDB (basic)": siMongodb,
  MySQL: siMysql,
  Python: siPython,
  SQLite: siSqlite
};

const conceptMarks = {
  Java: (
    <g>
      <path d="M9 3.5c2-1.6 4.7.1 2.8 1.4-1.5 1-1 1.6.1 2.1M13 3c1.8-1 3.1.3 1.7 1.2" stroke="#f89820" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 10.2h12v5.1a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5.1Z" fill="#5382a1" />
      <path d="M17 11.4h1.3a2 2 0 0 1 0 4H17M7 20h10" stroke="#5382a1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4.2 7.7c2.4 1 8.5 1 11 0" stroke="#f89820" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  ),
  SQL: (
    <g stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-12M4.5 11.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
      <path d="M8.2 8.5h7.6" strokeLinecap="round" />
    </g>
  ),
  "REST APIs": (
    <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" /><path d="M7 6h10M6.5 7.6l4.3 8.7m6.7-8.7-4.3 8.7" />
      <path d="M9.5 11.5h5" strokeDasharray="1.5 2" />
    </g>
  ),
  "CRUD operations": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M3.5 9.5h17M9 9.5V20m3.3-7.5h4.8m-2.4-2.4v4.8" />
    </g>
  ),
  "Backend development": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3.5" width="16" height="7" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="7" rx="1.5" />
      <circle cx="7.5" cy="7" r=".7" fill="currentColor" />
      <circle cx="7.5" cy="17" r=".7" fill="currentColor" />
      <path d="M11 7h5m-5 10h5" />
    </g>
  ),
  Arrays: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 4H4v16h3M17 4h3v16h-3" />
      <rect x="8" y="8" width="3" height="8" rx=".5" /><rect x="13" y="8" width="3" height="8" rx=".5" />
    </g>
  ),
  Strings: (
    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M8.5 7.5c-1.8 0-2.8 1.2-2.8 3v3c0 1.8 1 3 2.8 3M15.5 7.5c1.8 0 2.8 1.2 2.8 3v3c0 1.8-1 3-2.8 3M10 10h4m-4 4h4" />
    </g>
  ),
  Searching: (
    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" />
    </g>
  ),
  Sorting: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19V12m5 7V8m5 11V5m4 14V9M3.5 9l1.5-2 1.5 2m2-4 1.5-2 1.5 2m2-1 1.5-2 1.5 2" />
    </g>
  ),
  "Algorithmic problem solving": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="3" width="8" height="5" rx="1" /><path d="M12 8v3m-6 0h12v4M6 11v4" />
      <rect x="3" y="15" width="6" height="5" rx="1" /><rect x="15" y="15" width="6" height="5" rx="1" />
    </g>
  ),
  "Time and space complexity": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19V5m0 14h16" /><path d="m6.5 16 3-3 2.5 1 5-7 2 1" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </g>
  ),
  Encapsulation: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 1 1 4 0v2" />
    </g>
  ),
  Inheritance: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M6 12h12m-12 0v4m12-4v4" />
    </g>
  ),
  Polymorphism: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" />
      <path d="M7 12h4a3 3 0 0 0 3-3V8m-3 4a3 3 0 0 1 3 3v2m0-9h3m-3 9h3" />
    </g>
  ),
  Abstraction: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </g>
  ),
  DBMS: (
    <g stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="7.5" ry="3" />
      <path d="M4.5 5v14c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5M4.5 11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </g>
  ),
  "Operating systems": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
      <path d="M10 10h4v4h-4z" />
    </g>
  ),
  "Computer networks": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" />
      <path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" />
    </g>
  ),
  SDLC: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.5 9A8 8 0 0 0 5 6L3.5 8M3.5 8V4m0 4h4M4.5 15a8 8 0 0 0 14.5 3l1.5-2m0 0v4m0-4h-4" />
    </g>
  ),
  "Visual Studio": (
    <g>
      <path d="m16.6 3.1 5.4 2.2v13.4l-5.4 2.2L7 14.5l-4.2 3.2L1 16.4V7.6l1.8-1.3L7 9.5l9.6-6.4Zm0 4.1-5.2 4.8 5.2 4.8V7.2ZM4 9.5v5l3-2.5-3-2.5Z" fill="#9b4f96" />
    </g>
  ),
  Debugging: (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 8 7 6m8 2 2-2M7 11H4m3 4H4m13-4h3m-3 4h3M9 5.5h6a2 2 0 0 1 2 2V15a5 5 0 0 1-10 0V7.5a2 2 0 0 1 2-2Z" />
      <path d="M10 12h.01M14 12h.01M10 16c1.2.8 2.8.8 4 0" />
    </g>
  ),
  "Agile methodology": (
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 8a8.5 8.5 0 0 0-14-3L4 7m0 0V3m0 4h4m-4 5a8.5 8.5 0 0 0 14 3l2-2m0 0v4m0-4h-4" />
      <circle cx="12" cy="12" r="2" />
    </g>
  )
};

export default function SkillMark({ name }) {
  const brand = brandMarks[name];

  return (
    <span className={`skill-mark${brand ? " skill-mark-brand" : ""}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        role="presentation"
        style={brand ? { color: `#${brand.hex}` } : undefined}
      >
        {brand ? <path d={brand.path} fill="currentColor" /> : conceptMarks[name]}
      </svg>
    </span>
  );
}
