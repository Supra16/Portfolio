import type { HTMLAttributes } from "react";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  headingLevel?: 1 | 2 | 3;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  headingLevel = 2,
  className = "",
  ...props
}: SectionHeadingProps) {
  const Heading = ({ 1: "h1", 2: "h2", 3: "h3" } as const)[headingLevel];

  return (
    <div
      className={`section-heading${centered ? " section-heading--centered" : ""} ${className}`.trim()}
      {...props}
    >
      {eyebrow ? <p className="section-heading__eyebrow">{eyebrow}</p> : null}
      <Heading className="section-heading__title">{title}</Heading>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  );
}
