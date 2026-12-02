export default function ResumeLinks({ compact = false }) {
  return (
    <div className={`resume-links${compact ? " resume-links-compact" : ""}`}>
      <a className="button button-primary magic-trigger" href="/assets/Mote_Venu_SDE_Resume.pdf" target="_blank" rel="noopener noreferrer">
        View résumé <span aria-hidden="true">↗</span>
      </a>
      <a className="button button-quiet magic-trigger" href="/assets/Mote_Venu_SDE_Resume.pdf" download="Mote_Venu_SDE_Resume.pdf">
        Download PDF <span aria-hidden="true">↓</span>
      </a>
      {compact && (
        <a className="resume-docx-link" href="/assets/Mote_Venu_SDE_Resume.docx" download>
          Download original DOCX
        </a>
      )}
    </div>
  );
}
