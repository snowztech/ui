import * as React from "react";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  size?: "sm" | "md";
}

/** The native select, styled. Pass <option> children as usual. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { size = "md", className, ...rest },
  ref,
) {
  return <select ref={ref} className={cx("sn-select", size === "sm" && "sn-select--sm", className)} {...rest} />;
});
