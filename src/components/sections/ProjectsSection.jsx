import projects from '../../data/projects.json';
import './ProjectsSection.css';

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects">
      <div className="projects__header animate-fade-up">
        <span className="section-tag">Projects</span>
        <h2 className="section-title">Things I've <span className="gradient-text">built</span></h2>
      </div>

      <div className="projects__grid">
        {projects.map((p, i) => (
          <a
            key={p.id}
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card animate-fade-up"
            style={{ animationDelay: `${i * 120}ms`, '--card-accent': p.accent }}
          >
            {/* Cover image */}
            <div className="project-card__cover">
              <img src={p.image} alt={p.title} loading="lazy" />
            </div>

            {/* Card body */}
            <div className="project-card__body">
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>

              <div className="project-card__tags">
                {p.tags.map((t) => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>

              <span className="project-card__link">
                View Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
