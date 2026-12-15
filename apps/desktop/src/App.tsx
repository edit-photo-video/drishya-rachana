import './App.css'

function App() {
  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Drishya Rachana home">
          <span className="brand-mark" aria-hidden="true">
            दृ
          </span>
          <span>
            drishya
            <br />
            rachana
          </span>
        </a>
        <nav className="nav-links">
          <a className="nav-link active" href="#workspace" aria-current="page">
            <span aria-hidden="true">▦</span> Workspace
          </a>
          <a className="nav-link" href="#projects">
            <span aria-hidden="true">▤</span> Projects
          </a>
        </nav>
        <div className="sidebar-note">
          <span className="status-dot" />
          <span>Local workspace</span>
        </div>
      </aside>

      <section className="main-panel" id="workspace">
        <header className="topbar">
          <span className="breadcrumb">
            Workspace <span>/</span> Overview
          </span>
          <span className="local-badge">
            <span className="status-dot" /> On this device
          </span>
        </header>

        <div className="content">
          <section className="welcome">
            <div className="eyebrow">YOUR CREATIVE WORKSPACE</div>
            <h1>
              Make a story
              <br />
              <em>worth watching.</em>
            </h1>
            <p className="intro">
              Bring your photos and videos together. Shape the moments, set the pace, and make the
              final cut yours.
            </p>
            <button className="primary-button" type="button" disabled>
              <span aria-hidden="true">＋</span> Create a project
            </button>
            <p className="setup-note">Project creation is coming in the next build.</p>
          </section>

          <section className="setup-card" aria-labelledby="setup-title">
            <div className="card-icon" aria-hidden="true">
              ✳
            </div>
            <div>
              <h2 id="setup-title">A thoughtful edit, made locally</h2>
              <p>
                Drishya Rachana is being built to keep your original media on your computer. You
                will be able to review and change every suggested clip and enhancement before
                exporting.
              </p>
            </div>
            <span className="prototype-label">FOUNDATION</span>
          </section>

          <section className="steps-section" id="projects">
            <div className="section-heading">
              <div>
                <div className="eyebrow">THE WORKFLOW</div>
                <h2>From raw moments to your story</h2>
              </div>
              <span className="coming-soon">IN DEVELOPMENT</span>
            </div>
            <div className="steps-grid">
              <article className="step-card">
                <span className="step-number">01</span>
                <h3>Bring it in</h3>
                <p>Choose photos and videos from folders on your device.</p>
              </article>
              <article className="step-card">
                <span className="step-number">02</span>
                <h3>Find the moments</h3>
                <p>Review suggested highlights and shape the edit yourself.</p>
              </article>
              <article className="step-card">
                <span className="step-number">03</span>
                <h3>Make it yours</h3>
                <p>Adjust the look, preview the cut, and export your video.</p>
              </article>
            </div>
          </section>
          <footer className="page-footer">
            <span>Local-first by design</span>
            <span>Version 0.1.0 · Prototype</span>
          </footer>
        </div>
      </section>
    </main>
  )
}

export default App
