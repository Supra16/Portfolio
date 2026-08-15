import { skillGroups } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section" aria-labelledby="skills-title">
      <div className="section-shell">
        <SectionHeading
          titleId="skills-title"
          eyebrow="Player personnel file"
          title="Skills"
          description="A practical breakdown of the tools I bring to a software engineering team."
        />

        <article className="player-report">
          <header className="report-header">
            <div className="report-avatar" aria-hidden="true"><span>SV</span><strong>27</strong></div>
            <div className="report-identity">
              <p>Prospect evaluation</p>
              <h3>Suprathik Vinayakula</h3>
              <dl>
                <div><dt>Position</dt><dd>Software Engineer</dd></div>
                <div><dt>Archetype</dt><dd>Systems-minded builder</dd></div>
                <div><dt>Focus</dt><dd>Backend / Cloud / Applied AI</dd></div>
              </dl>
            </div>
            <div className="report-grade" aria-label="Primary focus: systems engineering">
              <span>Primary</span><strong>Systems</strong><small>Engineering</small>
            </div>
          </header>

          <div className="report-summary">
            <h4>Scout&apos;s summary</h4>
            <p>Comfortable moving from low-level performance work to production cloud services, with a track record of measuring impact and improving the systems around the product.</p>
          </div>

          <div className="report-depth-chart">
            {skillGroups.map((group, index) => (
              <section className="report-row" key={group.name} aria-labelledby={`skill-group-${index}`}>
                <div className="report-rank"><span>Unit</span><strong>0{index + 1}</strong></div>
                <div className="report-unit">
                  <h4 id={`skill-group-${index}`}>{group.name}</h4>
                  <p>{group.description}</p>
                </div>
                <ul className="report-skills" aria-label={`${group.name} skills`}>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </section>
            ))}
          </div>
          <footer className="report-footer"><span>Evaluation: portfolio résumé</span><span>Updated 2026</span></footer>
        </article>
      </div>
    </section>
  );
}
