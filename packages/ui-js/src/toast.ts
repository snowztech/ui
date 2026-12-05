// toast("Saved") shows a short message in the corner and removes it after a
// few seconds. The live region is made on first use and the message goes in a
// moment later, so screen readers announce even the first one.

export type ToastTone = "neutral" | "success" | "warning" | "danger";
export interface ToastOptions {
  tone?: ToastTone;
  /** Milliseconds on screen. */
  duration?: number;
}

function region(): HTMLElement {
  let r = document.querySelector<HTMLElement>(".sn-toaster");
  if (!r) {
    r = document.createElement("div");
    r.className = "sn-toaster";
    r.setAttribute("role", "status");
    // A manual popover lives in the top layer, so toasts show above an open dialog.
    r.popover = "manual";
    document.body.append(r);
  }
  if (!r.matches(":popover-open")) r.showPopover();
  return r;
}

export function toast(message: string, { tone = "neutral", duration = 4000 }: ToastOptions = {}): void {
  const r = region();
  const el = document.createElement("div");
  el.className = tone === "neutral" ? "sn-toast" : `sn-toast sn-toast--${tone}`;
  el.textContent = message;
  setTimeout(() => {
    r.append(el);
    setTimeout(() => el.remove(), duration);
  }, 50);
}
