import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

export interface ArenaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function ArenaButton({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ArenaButtonProps) {
  const classes = `arena-button${variant === "secondary" ? " arena-button--secondary" : ""} ${className}`.trim();
  return <button type={type} className={classes} {...props} />;
}

export interface ArenaLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
}

export function ArenaLink({ variant = "primary", className = "", ...props }: ArenaLinkProps) {
  const classes = `arena-button${variant === "secondary" ? " arena-button--secondary" : ""} ${className}`.trim();
  return <a className={classes} {...props} />;
}

