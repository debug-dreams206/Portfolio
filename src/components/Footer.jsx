export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__line">
          <span className="text-dim">$</span> echo "Built by Malekar Akhila © {year}"
        </p>
        <div className="footer__links">
          <a href="https://github.com/debug-dreams206" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/akhila95733" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:malekarakhila2006@gmail.com">Email</a>
        </div>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--border);
          padding: 28px 0;
        }
        .footer__inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-dim);
        }
        .footer__line .text-dim {
          margin-right: 6px;
        }
        .footer__links {
          display: flex;
          gap: 18px;
        }
        .footer__links a {
          color: var(--text-muted);
          transition: color 0.2s ease;
        }
        .footer__links a:hover {
          color: var(--accent);
        }
      `}</style>
    </footer>
  );
}
