const SKILL_GROUPS = [
  {
    label: "frontend",
    items: ["React", "JavaScript (ES6+)", "HTML5 & CSS3", "Vite", "Responsive Design"],
  },
  {
    label: "backend",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"],
  },
  {
    label: "tools",
    items: ["Git & GitHub", "VS Code", "Postman", "Vercel", "Render"],
  },
  {
    label: "core",
    items: ["Data Structures", "Problem Solving", "Debugging", "API Design"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-head">
          <p className="prompt">~/akhila $ ls skills/</p>
          <h2 className="section-title">Skills</h2>
          <p className="section-desc">
            The languages, frameworks, and tools I reach for most often when building projects.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skills__card card" key={group.label}>
              <h3 className="skills__group-title">
                <span className="text-dim">./</span>
                {group.label}
              </h3>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }
        .skills__group-title {
          font-family: var(--font-mono);
          font-size: 0.95rem;
          font-weight: 500;
          margin-bottom: 16px;
          color: var(--text);
        }
        .text-dim {
          color: var(--text-dim);
        }
        .skills__list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          list-style: none;
        }
      `}</style>
    </section>
  );
}
