import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="portfolio-section" aria-labelledby="about-title">
      <div className="section-shell about-layout">
        <div>
          <SectionHeading
            titleId="about-title"
            eyebrow="Scouting report"
            title="A systems-minded engineer"
            description= ""
          />
        </div>
        <div className="scouting-card">
          <p className="scouting-intro">
            I&apos;m a computer science graduate student at UIUC with experience spanning
            backend systems, distributed data pipelines, GPU optimization, and applied AI.
            I enjoy tracing a hard problem through every layer, from infrastructure and
            algorithms to the experience delivered to a user.
          </p>
        </div>
      </div>
    </section>
  );
}
