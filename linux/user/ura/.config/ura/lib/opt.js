// @ts-check

// Tiling layout and window transitions, both from the official plugins
// declared in ../plugins.json.

import animations, { easings } from "ura/animations";
import tiling from "ura/layouts";

export const duration = 200;
export const easing = easings.easeOutCubic;

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
  const layout = ura.use(tiling, {
    inner: 10,
    outer: 10,
  });
  ura.use(animations, { duration, easing });
  return layout;
}
