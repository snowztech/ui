// ESM entry. Consumers call init() themselves.
// Use ./auto for the side-effect "wire everything on load" entry.

export {
  bindCopyButton,
  initCopyButtons,
} from "./copy-button";

export {
  bindThemeToggle,
  initThemeToggles,
  getTheme,
  setTheme,
  toggleTheme,
  type Theme,
} from "./theme-toggle";

export { bindToc, initTocs } from "./toc";

export { bindTabs, initTabs } from "./tabs";

export { bindMenu, initMenus } from "./menu";

export { bindDialog, initDialogs } from "./dialog";

export { initTooltips } from "./tooltip";

export { toast, type ToastTone, type ToastOptions } from "./toast";

export { init } from "./auto";
