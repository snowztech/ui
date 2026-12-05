import * as React from "react";
import { bindDialog } from "../../ui-js/src/dialog";

const cx = (...parts: Array<string | undefined | false>) => parts.filter(Boolean).join(" ");

export interface DialogProps
  extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, "open" | "title" | "onClose"> {
  open: boolean;
  /** Called on Esc, a backdrop click, or a form with method="dialog". Set open to false here. */
  onClose: () => void;
  title: React.ReactNode;
  /** Buttons along the bottom, like Cancel and Delete. */
  actions?: React.ReactNode;
}

/** A modal on the native <dialog>: focus trap, Esc and backdrop come from the browser. */
export function Dialog({ open, onClose, title, actions, children, className, ...rest }: DialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    if (ref.current) bindDialog(ref.current);
  }, []);
  React.useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className={cx("sn-dialog", className)} aria-labelledby={titleId} onClose={onClose} {...rest}>
      <h2 id={titleId} className="sn-dialog__title">{title}</h2>
      <div className="sn-dialog__body">{children}</div>
      {actions && <div className="sn-dialog__actions">{actions}</div>}
    </dialog>
  );
}
