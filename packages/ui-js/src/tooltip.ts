// Tooltips are CSS only. This adds Esc to hide one without moving the mouse
// or focus away, which keyboard and magnifier users need (WCAG 1.4.13).

export function initTooltips(root: Document = document): void {
  const doc = root as Document & { snTooltips?: boolean };
  if (doc.snTooltips) return;
  doc.snTooltips = true;
  doc.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    doc.querySelectorAll<HTMLElement>(".sn-tooltip:is(:hover, :focus-within)").forEach((t) => {
      t.dataset.snDismissed = "";
      const reset = () => delete t.dataset.snDismissed;
      t.addEventListener("mouseleave", reset, { once: true });
      t.addEventListener("focusout", reset, { once: true });
    });
  });
}
