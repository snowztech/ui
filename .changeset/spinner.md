---
"@snowztech/ui-css": minor
"@snowztech/ui-js": minor
"@snowztech/ui": minor
---

Add a spinner and a loading state for buttons.

- `.sn-spinner` (CSS) and `<Spinner />` (React): a turning ring in `currentColor`, 1em by default, `--sn-spinner-size` or `size` to change it. With reduced motion it turns slower instead of stopping.
- `<Button loading>` shows a spinner before the label, sets `aria-busy` and disables the button, at full opacity. In HTML: `aria-busy="true" disabled` and a `<span class="sn-spinner" aria-hidden="true">` inside.

Nothing to change in products. Buttons that switch their label to "Saving…" can use `loading` instead.
