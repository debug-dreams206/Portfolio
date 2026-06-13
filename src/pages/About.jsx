export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-head">
          <p className="prompt">~/akhila $ cat about.md</p>
          <h2 className="section-title">About</h2>
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p>
              I'm a developer who likes the moment a stubborn bug turns into a working feature —
              which is more or less how I ended up calling my GitHub account{" "}
              <span className="text-accent">debug-dreams206</span>. I work across the stack, but
              I'm happiest building interfaces that feel quick, considered, and a little bit fun
              to use.
            </p>
            <p>
              My recent work includes <strong>CredAI</strong>, an animated landing page for an
              AI-driven credit risk tool, and this portfolio itself — a React frontend talking to
              an Express + MongoDB API. I enjoy projects that combine a real interface with a real
              backend, because that's where most of the interesting problems live.
            </p>
            <p>
              Outside of coursework and projects, I'm focused on getting better at system design,
              writing cleaner APIs, and picking up the small UI details that make software feel
              polished rather than just functional.
            </p>
          </div>

          <aside className="about__card">
            <h3 className="about__card-title">Quick facts</h3>
            <dl className="about__facts">
              <div>
                <dt>Focus</dt>
                <dd>Full-stack web development</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>React, Node.js, Express, MongoDB</dd>
              </div>
              <div>
                <dt>Currently</dt>
                <dd>Building and shipping personal projects</dd>
              </div>
              <div>
                <dt>Looking for</dt>
                <dd>Internships &amp; collaborative projects</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      <style>{`
        .about__grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 40px;
          align-items: start;
        }
        .about__text p {
          color: var(--text-muted);
          margin-bottom: 18px;
          max-width: 64ch;
        }
        .about__text p:last-child {
          margin-bottom: 0;
        }
        .about__text strong {
          color: var(--text);
        }
        .about__card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 26px;
        }
        .about__card-title {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 18px;
        }
        .about__facts {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .about__facts dt {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--accent);
          margin-bottom: 4px;
          letter-spacing: 0.04em;
        }
        .about__facts dd {
          font-size: 0.92rem;
          color: var(--text);
        }

        @media (max-width: 760px) {
          .about__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
