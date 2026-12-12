// @ts-check

// Ura script entry point (pure-JS port of the old Lua init.lua +
// lua/*.lua). `ura types` writes `ura.d.ts` and `jsconfig.json` next to
// this file so editors can type-check the configuration.

import opt from "./lib/opt.js";
import hook from "./lib/hook.js";
import keymap from "./lib/keymap.js";

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
  const layout = opt(ura);
  hook(ura);
  keymap(ura, layout);
}
