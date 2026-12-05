// Auto-wires every [data-sn-*] element on the page once the DOM is ready.
// Re-import safe (idempotent: each binder marks its element with data-sn-bound).

import { initCopyButtons } from "./copy-button";
import { initThemeToggles } from "./theme-toggle";
import { initTocs } from "./toc";
import { initTabs } from "./tabs";
import { initMenus } from "./menu";
import { initDialogs } from "./dialog";
import { initTooltips } from "./tooltip";

// So plain HTML can call SnowztechUI.toast("Saved") from the script tag build.
export { toast } from "./toast";

export function init(root: ParentNode = document): void {
  initCopyButtons(root);
  initThemeToggles(root);
  initTocs(root);
  initTabs(root);
  initMenus(root);
  initDialogs(root);
  initTooltips();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init(), { once: true });
  } else {
    init();
  }
}
