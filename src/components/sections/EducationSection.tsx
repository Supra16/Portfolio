import { education } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="portfolio-section" aria-labelledby="education-title">
      <div className="section-shell">
        <div>
          <SectionHeading
            titleId="education-title"
            eyebrow="In the rafters"
            title="Education"
            description="The academic foundation behind my systems, infrastructure, and machine-learning work."
          />
        </div>
        <div className="banner-rail">
          {education.map((entry) => (
            <article className="education-banner" key={entry.degree}>
              <p className="banner-year">{entry.graduation}</p>
              <div className="banner-monogram" aria-hidden="true">I</div>
              <h3>{entry.institution}</h3>
              <p className="banner-degree">{entry.degree}</p>
              <p className="banner-gpa">GPA {entry.gpa}</p>
              <div>
                <h4>Coursework</h4>
                <ul className="course-list">
                  {entry.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
