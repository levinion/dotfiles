// @ts-check

// Mirrors the old lua/keymap.lua.
//
// Intentional divergences from the Lua original:
//   * the `waymium` launcher (super+s) is gone -- not part of the desktop set.
//   * the second `super+b` registration from the old file (tag reset) was
//     a near no-op re-selecting the active tag; the browser binding stays.

const TAG_COUNT = 10;

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {string} command
 */
const shell = (ura, command) => ura.spawn(["sh", "-c", command]);

/** @param {number} index */
function wrap(index) {
  return ((index - 1 + TAG_COUNT) % TAG_COUNT) + 1;
}

/**
 * Shift the focused window to the next/previous index within its
 * current tag namespace (wrapping 1..TAG_COUNT, like the Lua config).
 * @param {import("ura").ExtensionAPI} ura
 * @param {number} delta
 */
function shift_window_tag(ura, delta) {
  const win = ura.window.focused();
  if (!win)
    return;
  const parsed = ura.tag.parse(win.tags[0] ?? ":1");
  const ns = parsed?.namespace ?? "";
  const index = parsed?.index ?? 1;
  win.setTags([ura.tag.format(ns, wrap(index + delta))]);
}

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {import("ura/layouts").LayoutsController} layout
 */
export default function (ura, layout) {
  const focused = () => ura.window.focused();

  // applications
  ura.registerKeybind("super+t", () => ura.spawn(["foot", "-e", "tmux"]));
  ura.registerKeybind("super+b", () => ura.spawn(["firefox-nightly"]));
  ura.registerKeybind("super+e", () =>
    ura.spawn(["foot", "-a", "yazi", "-e", "yazi"])
  );
  ura.registerKeybind("super+space", () =>
    ura.spawn(["foot", "-a", "fzfmenu", "-e", "fzfmenu"])
  );
  ura.registerKeybind("super+m", () =>
    ura.spawn(["foot", "-a", "fzfmenu", "-e", "fzfmenu", "-q", "m "])
  );

  // session
  ura.registerKeybind("super+shift+r", () => ura.reload());
  ura.registerKeybind("super+shift+e", () => ura.quit());
  ura.registerKeybind("super+shift+s", () =>
    ura.spawn(["dms", "ipc", "call", "lock", "lock"])
  );

  // windows
  ura.registerKeybind("super+q", () => focused()?.close());
  ura.registerKeybind("alt+space", () => focused()?.toggleFloating());
  ura.registerKeybind("super+f", () => focused()?.toggleFullscreen());
  ura.registerKeybind("super+shift+f", () => layout.toggle("monocle"));
  ura.registerKeybind("super+shift+m", () => focused()?.setTags([]));

  // layout
  /** @type {Record<string, import("ura/layouts").FocusDirection>} */
  const directions = { h: "left", j: "down", k: "up", l: "right" };
  for (const [key, direction] of Object.entries(directions)) {
    ura.registerKeybind(`super+${key}`, () => layout.focus(direction));
  }
  ura.registerKeybind("super+left", () => layout.shrink(0.1));
  ura.registerKeybind("super+right", () => layout.expand(0.1));

  // tags (native navigation: index steps stay in the current
  // namespace; namespace switching cycles the namespaces in use)
  ura.registerKeybind(["ctrl+left", "super+wheel_up"], () =>
    ura.output.focused()?.prevIndex(1)
  );
  ura.registerKeybind(["ctrl+right", "super+wheel_down"], () =>
    ura.output.focused()?.nextIndex(1)
  );
  ura.registerKeybind(["ctrl+shift+left", "super+shift+wheel_up"], () =>
    shift_window_tag(ura, -1)
  );
  ura.registerKeybind(["ctrl+shift+right", "super+shift+wheel_down"], () =>
    shift_window_tag(ura, 1)
  );
  ura.registerKeybind(["ctrl+alt+left", "super+mouse_side"], () =>
    ura.output.focused()?.prevNamespace()
  );
  ura.registerKeybind(["ctrl+alt+right", "super+mouse_extra"], () =>
    ura.output.focused()?.nextNamespace()
  );
  for (let index = 1; index <= TAG_COUNT; index++) {
    const key = index === TAG_COUNT ? "0" : String(index);
    ura.registerKeybind(`super+${key}`, () =>
      ura.output.focused()?.selectNamespace("", index)
    );
  }

  // screenshots
  ura.registerKeybind("super+shift+3", () =>
    shell(ura, "dms screenshot full --no-clipboard -d ~/Pictures/Catch")
  );
  ura.registerKeybind("super+shift+4", () =>
    shell(
      ura,
      "dms screenshot region --no-confirm --no-clipboard -d ~/Pictures/Catch"
    )
  );
  ura.registerKeybind("super+ctrl+shift+3", () =>
    shell(ura, "dms screenshot full --no-file")
  );
  ura.registerKeybind("super+ctrl+shift+4", () =>
    shell(ura, "dms screenshot region --no-confirm --no-file")
  );
  ura.registerKeybind("super+shift+o", () => ura.spawn(["screencapture"]));

  // media keys
  ura.registerKeybind("XF86AudioRaiseVolume", () =>
    ura.spawn(["dms", "ipc", "call", "audio", "increment", "5"])
  );
  ura.registerKeybind("XF86AudioLowerVolume", () =>
    ura.spawn(["dms", "ipc", "call", "audio", "decrement", "5"])
  );
  ura.registerKeybind("XF86MonBrightnessUp", () =>
    shell(ura, 'dms ipc call brightness increment 5 ""')
  );
  ura.registerKeybind("XF86MonBrightnessDown", () =>
    shell(ura, 'dms ipc call brightness decrement 5 ""')
  );
}
