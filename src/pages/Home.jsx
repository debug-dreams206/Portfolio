import { useEffect, useState } from "react";

const LINES = [
  { prompt: "whoami", output: "Akhila Malekar" },
  { prompt: "cat role.txt", output: "Frontend-leaning Full-Stack Developer" },
  { prompt: "cat focus.txt", output: "React · Node.js · Express · MongoDB" },
  { prompt: "echo $STATUS", output: "Open to internships & collaborations" },
];

export default function Home() {
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (revealed >= LINES.length) return;
    const timer = setTimeout(() => setRevealed((r) => r + 1), 550);
    return () => clearTimeout(timer);
  }, [revealed]);

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="prompt">~/akhila $ open portfolio.tsx</p>
          <h1 className="hero__title">
            Building things,
            <br />
            <span className="text-accent">debugging dreams.</span>
          </h1>
          <p className="hero__lead">
            I'm <strong>Malekar Akhila</strong> — a developer who enjoys turning rough ideas into
            working software, one commit at a time. I build clean, responsive interfaces and the
            APIs that power them.
          </p>
          <div className="hero__actions">
            <a className="btn btn-primary" href="#projects">
              View projects
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="hero__links">
            <a href="https://github.com/debug-dreams206" target="_blank" rel="noreferrer">
              github.com/debug-dreams206
            </a>
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/akhila95733" target="_blank" rel="noreferrer">
              linkedin.com/in/akhila95733
            </a>
          </div>
        </div>

        <div className="hero__terminal" role="img" aria-label="Terminal window introducing Akhila Malekar">
          <div className="hero__terminal-bar">
            <span className="hero__dot hero__dot--red" />
            <span className="hero__dot hero__dot--yellow" />
            <span className="hero__dot hero__dot--green" />
            <span className="hero__terminal-title">akhila@debug-dreams: ~</span>
          </div>
          <div className="hero__terminal-body">
            {LINES.slice(0, revealed).map((line, i) => (
              <div className="hero__line" key={i}>
                <p className="hero__line-prompt">
                  <span className="text-accent">➜</span> ~ {line.prompt}
                </p>
                <p className="hero__line-output">{line.output}</p>
              </div>
            ))}
            {revealed < LINES.length && (
              <p className="hero__line-prompt">
                <span className="text-accent">➜</span> ~ <span className="hero__caret" />
              </p>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          padding: 80px 0 96px;
          border-bottom: 1px solid var(--border);
        }
        .hero__inner {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 56px;
          align-items: center;
        }
        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 6vw, 3.6rem);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin-bottom: 22px;
        }
        .hero__lead {
          color: var(--text-muted);
          max-width: 52ch;
          margin-bottom: 30px;
          font-size: 1.02rem;
        }
        .hero__actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .hero__links {
          display: flex;
          gap: 10px;
          align-items: center;
          flex-wrap: wrap;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-dim);
        }
        .hero__links a {
          color: var(--text-muted);
          transition: color 0.2s ease;
        }
        .hero__links a:hover {
          color: var(--accent-2);
        }

        .hero__terminal {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: 0 30px 80px -40px rgba(255, 138, 61, 0.25);
        }
        .hero__terminal-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          background: var(--surface-raised);
        }
        .hero__dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          display: inline-block;
        }
        .hero__dot--red { background: #ff5f57; }
        .hero__dot--yellow { background: #febc2e; }
        .hero__dot--green { background: #28c840; }
        .hero__terminal-title {
          margin-left: 8px;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-dim);
        }
        .hero__terminal-body {
          padding: 22px 20px;
          font-family: var(--font-mono);
          font-size: 0.88rem;
          min-height: 220px;
        }
        .hero__line {
          margin-bottom: 14px;
        }
        .hero__line-prompt {
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .hero__line-output {
          color: var(--text);
          padding-left: 18px;
        }
        .hero__caret {
          display: inline-block;
          width: 8px;
          height: 1em;
          background: var(--accent);
          vertical-align: middle;
          margin-left: 6px;
          animation: blink 1.1s steps(1) infinite;
        }

        @media (max-width: 860px) {
          .hero__inner {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .hero {
            padding: 56px 0 64px;
          }
        }
      `}</style>
    </section>
  );
}
