import { useEffect, useState } from "react";

const LINKS = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "contact", label: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__brand-prompt">~/</span>akhila
          <span className="navbar__cursor" aria-hidden="true" />
        </a>

        <nav className="navbar__links navbar__links--desktop" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="navbar__link">
              <span className="navbar__link-comment">// </span>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="navbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav className="navbar__links navbar__links--mobile" aria-label="Mobile navigation">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="navbar__link" onClick={handleLinkClick}>
              <span className="navbar__link-comment">// </span>
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(11, 14, 20, 0.7);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid transparent;
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .navbar--scrolled {
          border-bottom-color: var(--border);
          background: rgba(11, 14, 20, 0.92);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .navbar__brand {
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 1rem;
          letter-spacing: 0.01em;
          display: inline-flex;
          align-items: center;
        }
        .navbar__brand-prompt {
          color: var(--accent);
          margin-right: 2px;
        }
        .navbar__cursor {
          display: inline-block;
          width: 8px;
          height: 1.05em;
          margin-left: 6px;
          background: var(--accent);
          animation: blink 1.1s steps(1) infinite;
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .navbar__links--desktop {
          display: flex;
          gap: 28px;
        }
        .navbar__link {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: color 0.2s ease;
        }
        .navbar__link:hover {
          color: var(--text);
        }
        .navbar__link-comment {
          color: var(--text-dim);
        }
        .navbar__toggle {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 32px;
          height: 32px;
          background: none;
          border: none;
          padding: 0;
        }
        .navbar__toggle span {
          display: block;
          height: 2px;
          width: 100%;
          background: var(--text);
          border-radius: 2px;
        }
        .navbar__links--mobile {
          display: none;
        }

        @media (max-width: 760px) {
          .navbar__links--desktop {
            display: none;
          }
          .navbar__toggle {
            display: flex;
          }
          .navbar__links--mobile {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 8px 24px 20px;
            border-top: 1px solid var(--border);
            background: rgba(11, 14, 20, 0.97);
          }
          .navbar__links--mobile .navbar__link {
            padding: 10px 0;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </header>
  );
}
