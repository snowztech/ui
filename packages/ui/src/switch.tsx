import * as React from "react";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "role"> {
  /** Text beside the switch. Without it, give the switch an aria-label. */
  label?: React.ReactNode;
}

/** On or off. A checkbox underneath, so `checked`, `onChange` and forms work as usual. */
export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, className, ...rest },
  ref,
) {
  const input = <input ref={ref} type="checkbox" role="switch" className={cx("sn-switch", className)} {...rest} />;
  return label ? <label>{input}{label}</label> : input;
});
