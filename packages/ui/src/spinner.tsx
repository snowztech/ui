import * as React from "react";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export interface SpinnerProps {
  /** Pixels. Defaults to the text size around it. */
  size?: number;
  /** What's loading, for screen readers. */
  label?: string;
  style?: React.CSSProperties;
  className?: string;
}

/** A turning ring, for work under way. Inside a button, use `<Button loading>`. */
export const Spinner = ({ size, label = "Loading", style, className }: SpinnerProps) => (
  <span
    role="status"
    aria-label={label}
    className={cx("sn-spinner", className)}
    style={{ ...(size ? { ["--sn-spinner-size" as string]: `${size}px` } : null), ...style }}
  />
);
