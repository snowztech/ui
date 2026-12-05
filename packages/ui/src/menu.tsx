import * as React from "react";
import { bindMenu } from "../../ui-js/src/menu";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export type MenuItem =
  | { label: React.ReactNode; onSelect: () => void; danger?: boolean; disabled?: boolean }
  | { label: React.ReactNode; href: string; danger?: boolean }
  | "separator";

export interface MenuProps {
  /** The button that opens the menu, like <Button> or <IconButton>. */
  trigger: React.ReactElement;
  items: MenuItem[];
  className?: string;
}

// React 18 types don't know the popover attribute yet; React 19 does.
const popover = { popover: "auto" } as React.HTMLAttributes<HTMLDivElement>;

/** Actions that open from a button. Esc, outside clicks and arrow keys work. */
export function Menu({ trigger, items, className }: MenuProps) {
  const wrap = React.useRef<HTMLSpanElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const m = menu.current;
    const button = wrap.current?.firstElementChild;
    if (!m) return;
    bindMenu(m);
    // Linking the button by property instead of the popovertarget attribute
    // works with any trigger component and in React 18 and 19 alike.
    if (button instanceof HTMLButtonElement) button.popoverTargetElement = m;
  }, []);

  return (
    <span ref={wrap} style={{ display: "contents" }}>
      {trigger}
      <div ref={menu} className={cx("sn-menu", className)} {...popover}>
        {items.map((item, i) =>
          item === "separator" ? <hr key={i} />
          : "href" in item ? (
            <a key={i} href={item.href} className={item.danger ? "sn-menu__danger" : undefined}>{item.label}</a>
          ) : (
            <button
              key={i}
              type="button"
              disabled={item.disabled}
              className={item.danger ? "sn-menu__danger" : undefined}
              onClick={item.onSelect}
            >
              {item.label}
            </button>
          ),
        )}
      </div>
    </span>
  );
}
