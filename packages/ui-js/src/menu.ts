// Wires every .sn-menu[popover]. The Popover API already opens it, closes it
// on Esc or a click outside, and tells screen readers it's expanded. This adds
// what a menu still needs: focus the first item on open, arrow keys between
// items, and close after an item is picked.

const items = (menu: HTMLElement) =>
  [...menu.querySelectorAll<HTMLElement>(":scope > :is(button, a):not(:disabled)")];

export function bindMenu(menu: HTMLElement): void {
  if (menu.dataset.snBound === "menu") return;
  menu.dataset.snBound = "menu";

  menu.addEventListener("toggle", (e) => {
    if ((e as ToggleEvent).newState === "open") items(menu)[0]?.focus();
  });
  menu.addEventListener("click", (e) => {
    const item = (e.target as HTMLElement).closest("button, a");
    if (item?.parentElement === menu) menu.hidePopover();
  });
  menu.addEventListener("keydown", (e) => {
    const all = items(menu);
    const i = all.indexOf(document.activeElement as HTMLElement);
    const next =
      e.key === "ArrowDown" ? all[(i + 1) % all.length]
      : e.key === "ArrowUp" ? all[(i - 1 + all.length) % all.length]
      : e.key === "Home" ? all[0]
      : e.key === "End" ? all[all.length - 1]
      : null;
    if (!next) return;
    e.preventDefault();
    next.focus();
  });
}

export function initMenus(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>(".sn-menu[popover]").forEach(bindMenu);
}
