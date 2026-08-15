import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export interface StatDisplayProps extends HTMLAttributes<HTMLDivElement> {
  value: ReactNode;
  label: string;
  accessibleValue?: string;
}

export function StatDisplay({
  value,
  label,
  accessibleValue,
  className = "",
  ...props
}: StatDisplayProps) {
  return (
    <div className={`stat-display ${className}`.trim()} {...props}>
      <span className="stat-display__value" aria-label={accessibleValue}>
        {value}
      </span>
      <span className="stat-display__label">{label}</span>
    </div>
  );
}

export interface ScoreboardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  label?: string;
  columns?: 1 | 2 | 3 | 4;
}

export function Scoreboard({
  children,
  label = "Career scoreboard",
  columns = 4,
  className = "",
  ...props
}: ScoreboardProps) {
  const style = { "--scoreboard-columns": columns } as CSSProperties;

  return (
    <div className={`scoreboard ${className}`.trim()} {...props}>
      <p className="scoreboard__label">{label}</p>
      <div className="scoreboard__grid" style={style} role="list">
        {children}
      </div>
    </div>
  );
}

