import { projects } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <div className="section-shell">
        <SectionHeading
          titleId="projects-title"
          eyebrow="Featured builds"
          title="Projects"
          description="A closer look at the systems work currently on display."
        />

        <div className="trophy-case" aria-label="Featured project display case">
          <div className="case-header" aria-hidden="true">
            <span>SV</span><p>Engineering honors</p><span>27</span>
          </div>
          <div className="case-interior">
            <div className="case-spotlights" aria-hidden="true" />
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-trophy" key={project.title}>
                  <div className="trophy-emblem" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  {project.repositoryUrl ? (
                    <a
                      className="trophy-plaque trophy-plaque--link"
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <p className="plaque-label">Featured build {String(index + 1).padStart(2, "0")}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </a>
                  ) : (
                    <div className="trophy-plaque">
                      <p className="plaque-label">Featured build {String(index + 1).padStart(2, "0")}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <div className="case-shelf" aria-hidden="true" />
          </div>
          <div className="glass-doors" aria-hidden="true"><span /><span /></div>
          <div className="case-base" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
