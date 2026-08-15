import type { ElementType, HTMLAttributes, ReactNode } from "react";

export interface CourtSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  tone?: "transparent" | "dark";
  courtLines?: boolean;
}

export function CourtSection({
  children,
  as: Component = "section",
  tone = "transparent",
  courtLines = false,
  className = "",
  ...props
}: CourtSectionProps) {
  const classes = [
    "court-section",
    tone === "dark" ? "court-section--dark" : "",
    courtLines ? "court-section--lined" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

