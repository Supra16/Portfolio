import type { HTMLAttributes, ReactNode } from "react";

export interface CardShellProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  header?: ReactNode;
  accent?: boolean;
  as?: "article" | "div" | "li";
}

export function CardShell({
  children,
  header,
  accent = false,
  as: Component = "article",
  className = "",
  ...props
}: CardShellProps) {
  return (
    <Component
      className={`arena-card${accent ? " arena-card--accent" : ""} ${className}`.trim()}
      {...props}
    >
      {header ? <div className="arena-card__header">{header}</div> : null}
      <div className="arena-card__body">{children}</div>
    </Component>
  );
}

export interface BannerShellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function BannerShell({ children, className = "", ...props }: BannerShellProps) {
  return (
    <div className={`banner-shell ${className}`.trim()} {...props}>
      <div className="banner-shell__content">{children}</div>
    </div>
  );
}

