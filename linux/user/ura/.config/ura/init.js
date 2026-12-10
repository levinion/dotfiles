// @ts-check
/// <reference path="./ura.d.ts" />

// Ura 0.3 script entry point.
//
// Migrated from the Lua configuration (init.lua + lua/*.lua) after the
// JavaScript/QuickJS port. `ura init` writes `ura.d.ts` and `jsconfig.json`
// next to this file so editors can type-check the configuration.

import opt from "./lib/opt.js";
import hook from "./lib/hook.js";
import keymap from "./lib/keymap.js";

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
  opt(ura);
  hook(ura);
  keymap(ura);
}
