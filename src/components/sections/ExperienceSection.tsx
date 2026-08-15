"use client";

import Image from "next/image";
import { useState } from "react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section id="experience" className="portfolio-section" aria-labelledby="experience-title">
      <div className="section-shell">
        <SectionHeading
          titleId="experience-title"
          eyebrow="Career seasons"
          title="Experience"
          description="Tap a card to flip it over and see the work behind each season."
        />

        <div className="experience-grid">
          {experiences.map((experience, index) => {
            const isFlipped = flippedCard === index;
            const detailId = `experience-detail-${index}`;
            const cardNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                className={`trading-card${isFlipped ? " is-flipped" : ""}`}
                key={experience.employer}
                data-employer={experience.employer}
              >
                <button
                  className="trading-card__button"
                  type="button"
                  aria-expanded={isFlipped}
                  aria-controls={detailId}
                  aria-label={`${isFlipped ? "Hide" : "Show"} ${experience.employer} details`}
                  onClick={() => setFlippedCard(isFlipped ? null : index)}
                >
                  <span className="trading-card__inner">
                    <span className="trading-card__face trading-card__front" aria-hidden={isFlipped}>
                      <span className="trading-card__foil" aria-hidden="true" />
                      <span className="trading-card__topline">
                        <span>Career card</span>
                        <span>No. {cardNumber}</span>
                      </span>

                      <span className="trading-card__logo-frame">
                        <span className="trading-card__logo">
                          <Image
                            src={experience.logo}
                            alt=""
                            width={240}
                            height={130}
                            sizes="(max-width: 650px) 62vw, 280px"
                          />
                        </span>
                      </span>

                      <span className="trading-card__nameplate">
                        <strong>{experience.employer}</strong>
                      </span>
                      <span className="trading-card__role">{experience.role}</span>
                      <span className="trading-card__dates">{experience.dates}</span>

                      <span className="trading-card__front-footer">
                        <span>{experience.season}</span>
                        <span>Flip for stats <span aria-hidden="true">↻</span></span>
                      </span>
                    </span>

                    <span
                      id={detailId}
                      className="trading-card__face trading-card__back"
                      aria-hidden={!isFlipped}
                    >
                      <span className="trading-card__back-header">
                        <span className="trading-card__back-logo">
                          <Image
                            src={experience.logo}
                            alt=""
                            width={100}
                            height={54}
                            sizes="80px"
                          />
                        </span>
                        <span>
                          <strong>{experience.employer}</strong>
                          <small>{experience.role}</small>
                        </span>
                        <b>{cardNumber}</b>
                      </span>

                      <span className="trading-card__bio">
                        <span><b>Season</b>{experience.dates}</span>
                        <span><b>Location</b>{experience.location}</span>
                      </span>

                      <span className="trading-card__metric">{experience.featuredMetric}</span>

                      <span className="trading-card__highlights">
                        <strong>Season highlights</strong>
                        <ul>
                          {experience.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </span>

                      <span className="trading-card__technologies" aria-label="Technologies used">
                        {experience.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </span>

                      <span className="trading-card__back-footer">
                        <span>SV · Career collection</span>
                        <span>Flip to front <span aria-hidden="true">↻</span></span>
                      </span>
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
