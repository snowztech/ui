// Wires every dialog.sn-dialog so a click on the backdrop closes it, like Esc
// does. Opening and closing need no JS: command="show-modal" and
// command="close" on buttons, or showModal() and close().

export function bindDialog(dialog: HTMLDialogElement): void {
  if (dialog.dataset.snBound === "dialog") return;
  dialog.dataset.snBound = "dialog";
  dialog.addEventListener("click", (e) => {
    // Clicks inside the dialog's own padding also target the dialog, so check
    // the point, not just the target. Keyboard clicks target the button.
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const out = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (out) dialog.close();
  });
}

export function initDialogs(root: ParentNode = document): void {
  root.querySelectorAll<HTMLDialogElement>("dialog.sn-dialog").forEach(bindDialog);
}
