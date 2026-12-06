import * as React from "react";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

type Common = {
  variant?: "primary" | "secondary" | "ghost" | "accent" | "danger";
  size?: "sm" | "md" | "lg";
  /** Shows a spinner before the label and disables the button until it's done. */
  loading?: boolean;
};

export type ButtonProps = Common &
  (
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  );

/** A button, or a link styled as one when you pass `href`. */
export function Button({ variant = "secondary", size = "md", loading, className, children, ...rest }: ButtonProps) {
  const cls = cx(
    "sn-btn",
    `sn-btn--${variant}`,
    size === "sm" && "sn-btn--sm",
    size === "lg" && "sn-btn--lg",
    className,
  );
  const content = loading ? <><span className="sn-spinner" aria-hidden="true" />{children}</> : children;
  if (rest.href !== undefined) {
    return <a className={cls} aria-busy={loading || undefined} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>{content}</a>;
  }
  const { type = "button", disabled, ...button } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...button}>{content}</button>;
}
