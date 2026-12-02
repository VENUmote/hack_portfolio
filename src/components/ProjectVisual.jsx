export default function ProjectVisual({ art }) {
  const projectType = art === "project-art-one"
    ? "compiler"
    : art === "project-art-two"
      ? "resume"
      : "names";

  return (
    <div className={`project-art ${art}`} aria-hidden="true">
      <div className={`interface-preview interface-${projectType}`}>
        <div className="interface-chrome">
          <div className="interface-dots"><i /><i /><i /></div>
          <span className="interface-address">mote.venu / {projectType === "names" ? "name-finder" : projectType === "resume" ? "resume-studio" : "workspace"}</span>
          <span className="interface-preview-label">CONCEPT PREVIEW</span>
        </div>

        {projectType === "compiler" && (
          <div className="compiler-screen">
            <header className="interface-toolbar">
              <span className="interface-brand"><b>V</b> Venu Compiler</span>
              <span className="interface-select">Python <i>⌄</i></span>
              <span className="interface-run"><i /> Run code</span>
            </header>
            <div className="compiler-workspace">
              <div className="editor-pane">
                <span className="pane-label">EDITOR <i>main.py</i></span>
                <div className="code-lines">
                  <span><i>01</i><b>def</b> greet(name):</span>
                  <span><i>02</i>  <b>return</b> <em>f"Hello, {"{"}name{"}"}!"</em></span>
                  <span><i>03</i></span>
                  <span><i>04</i>print(greet(<em>"Venu"</em>))</span>
                </div>
              </div>
              <div className="output-pane">
                <span className="pane-label">OUTPUT <i className="output-status">READY</i></span>
                <div className="output-content">
                  <b><i />Execution output</b>
                  <span>Hello, Venu!</span>
                  <small>Process finished</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {projectType === "resume" && (
          <div className="resume-screen">
            <aside className="resume-sidebar">
              <span className="resume-brand"><b>N</b> Narsawa</span>
              <span className="resume-nav active"><i /> My résumé</span>
              <span className="resume-nav"><i /> Job match</span>
              <span className="resume-nav"><i /> Suggestions</span>
              <span className="resume-sidebar-note">RESUME WORKSPACE</span>
            </aside>
            <div className="resume-workspace">
              <div className="resume-heading">
                <div><small>YOUR WORKSPACE</small><b>Build your next résumé</b></div>
                <span className="resume-action">New résumé +</span>
              </div>
              <div className="resume-panels">
                <div className="resume-editor-card">
                  <span className="resume-card-title"><i /> Import or start fresh</span>
                  <div className="resume-dropzone"><b>↑</b><span>Drop a PDF or DOCX here</span><small>or choose a file to import</small></div>
                  <div className="resume-progress"><i /><span>Résumé sections</span><b>Review</b></div>
                </div>
                <div className="resume-insights-card">
                  <span className="resume-card-title">JOB DESCRIPTION <i>↗</i></span>
                  <div className="resume-insight-line wide" />
                  <div className="resume-insight-line" />
                  <div className="resume-insight-divider" />
                  <small>SKILL-GAP INSIGHTS</small>
                  <b className="resume-insight-copy">Suggestions tailored to your role</b>
                  <span className="resume-insight-chip">Review suggestions</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {projectType === "names" && (
          <div className="names-screen">
            <header className="names-toolbar">
              <span className="names-brand"><b>K</b> little names</span>
              <span className="names-step">NAME EXPLORER <i>01 / 03</i></span>
            </header>
            <div className="names-content">
              <div className="names-welcome">
                <small>YOUR NAME-FINDING ASSISTANT</small>
                <b>Let’s find a name<br />that feels just right.</b>
                <span>Tell the assistant what matters to you.</span>
                <div className="name-preferences">
                  <i>Meaningful</i><i>Unique</i><i>Explore names</i>
                </div>
              </div>
              <div className="names-chat">
                <div className="chat-head"><i /> NAME ASSISTANT <span>READY</span></div>
                <div className="chat-message">What kind of names are you looking for?</div>
                <div className="chat-reply">Something meaningful and unique</div>
                <div className="suggestion-row">
                  <div><i>✦</i><span>PERSONALIZED SUGGESTION</span><b>Name suggestion</b></div>
                  <div><i>✧</i><span>EXPLORE MORE</span><b>Browse names <em>↗</em></b></div>
                </div>
                <div className="chat-input"><span>Ask for another suggestion...</span><b>↑</b></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
