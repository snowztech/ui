import * as React from "react";
import { initTooltips } from "../../ui-js/src/tooltip";

export interface TooltipProps {
  content: React.ReactNode;
  /** One focusable element, like a button or a link. */
  children: React.ReactElement;
}

/** A short hint on hover or focus. Esc hides it. */
export function Tooltip({ content, children }: TooltipProps) {
  const id = React.useId();
  React.useEffect(() => initTooltips(), []);
  return (
    <span className="sn-tooltip">
      {React.cloneElement(children, { "aria-describedby": id } as React.HTMLAttributes<HTMLElement>)}
      <span role="tooltip" id={id}>{content}</span>
    </span>
  );
}
