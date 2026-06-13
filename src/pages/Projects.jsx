import { useEffect, useState } from "react";
import { getProjects } from "../api/portfolio";

// Shown if the API is unreachable, so the page still looks complete.
const FALLBACK_PROJECTS = [
  {
    _id: "fallback-credai",
    title: "CredAI – AI Credit Risk Assessment",
    description:
      "An animated landing page for an AI-powered credit risk platform, with a live score simulator, factor explainability, and an analytics dashboard.",
    techStack: ["React", "Vite", "Tailwind CSS", "Chart.js"],
    githubLink: "https://github.com/debug-dreams206/Credit",
    liveLink: "https://debug-dreams206.github.io/Credit/",
  },
  {
    _id: "fallback-portfolio",
    title: "Personal Portfolio Website",
    description:
      "This site — a React frontend backed by an Express + MongoDB API serving projects and contact messages.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    githubLink: "https://github.com/debug-dreams206",
    liveLink: "",
  },
  {
    _id: "fallback-todo",
    title: "Simple ToDo App",
    description: "A task manager with add, complete, and delete actions and persistent storage.",
    techStack: ["React", "LocalStorage"],
    githubLink: "https://github.com/debug-dreams206",
    liveLink: "",
  },
  {
    _id: "fallback-weather",
    title: "Weather App",
    description: "Looks up live weather conditions and forecasts for any city via a public API.",
    techStack: ["React", "REST API"],
    githubLink: "https://github.com/debug-dreams206",
    liveLink: "",
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    getProjects()
      .then((data) => {
        if (!cancelled) setProjects(data.length ? data : FALLBACK_PROJECTS);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setProjects(FALLBACK_PROJECTS);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-head">
          <p className="prompt">~/akhila $ git log --projects</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-desc">
            A few things I've built, fetched live from the portfolio API.
          </p>
          {error && (
            <p className="projects__notice">
              Couldn't reach the live API — showing cached project data instead.
            </p>
          )}
        </div>

        {projects === null ? (
          <div className="projects__grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="card projects__skeleton" key={i} aria-hidden="true">
                <div className="skeleton-line skeleton-line--title" />
                <div className="skeleton-line" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line--short" />
              </div>
            ))}
          </div>
        ) : (
          <div className="projects__grid">
            {projects.map((project) => (
              <article className="card projects__card" key={project._id}>
                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__desc">{project.description}</p>

                {project.techStack?.length > 0 && (
                  <ul className="projects__stack">
                    {project.techStack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="projects__links">
                  {project.liveLink && (
                    <a className="btn btn-primary" href={project.liveLink} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  )}
                  {project.githubLink && (
                    <a className="btn" href={project.githubLink} target="_blank" rel="noreferrer">
                      Source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .projects__notice {
          margin-top: 12px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-dim);
        }
        .projects__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }
        .projects__card {
          display: flex;
          flex-direction: column;
        }
        .projects__title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .projects__desc {
          color: var(--text-muted);
          font-size: 0.92rem;
          margin-bottom: 18px;
          flex: 1;
        }
        .projects__stack {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          list-style: none;
          margin-bottom: 18px;
        }
        .projects__links {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .projects__skeleton {
          min-height: 220px;
        }
        .skeleton-line {
          height: 12px;
          border-radius: 4px;
          background: var(--surface-raised);
          margin-bottom: 12px;
          animation: pulse 1.4s ease-in-out infinite;
        }
        .skeleton-line--title {
          width: 60%;
          height: 18px;
        }
        .skeleton-line--short {
          width: 40%;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
