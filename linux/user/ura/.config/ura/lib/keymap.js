// @ts-check

// Mirrors the old lua/keymap.lua, using the native tag/navigation APIs.
//
// Intentional divergences from the Lua original:
//   * the `waymium` launcher (super+s) is gone -- not part of the desktop set.
//   * the second `super+b` registration from the old file (tag reset) was
//     a near no-op re-selecting the active tag; the browser binding stays.
//   * `super+shift+f` toggles the monocle layout (the old builtin
//     "maximize" layout has no state equivalent; window fullscreen is
//     super+f).

const TAG_COUNT = 10;

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {import("ura/layouts").LayoutsController} layout
 */
export default function (ura, layout) {
  const focused = () => ura.window.focused();
  const output = () => ura.output.focused();

  ura.registerKeybinds({
    // applications
    "super+t": () => ura.spawn(["foot", "-e", "tmux"]),
    "super+b": () => ura.spawn(["firefox-nightly"]),
    "super+e": () => ura.spawn(["foot", "-a", "yazi", "-e", "yazi"]),
    "super+space": () =>
      ura.spawn(["foot", "-a", "fzfmenu", "-e", "fzfmenu"]),
    "super+m": () =>
      ura.spawn(["foot", "-a", "fzfmenu", "-e", "fzfmenu", "-q", "m "]),

    // session
    "super+shift+r": () => ura.reload(),
    "super+shift+e": () => ura.quit(),
    "super+shift+s": () =>
      ura.spawn(["dms", "ipc", "call", "lock", "lock"]),

    // windows
    "super+q": () => focused()?.close(),
    "alt+space": () => focused()?.toggleFloating(),
    "super+f": () => focused()?.toggleFullscreen(),
    "super+shift+f": () => layout.toggle("monocle"),
    "super+shift+m": () => focused()?.setTags([]),

    // layout focus, resize (0.1 step, as in Lua), and swap
    "super+h": () => layout.focus("left"),
    "super+j": () => layout.focus("down"),
    "super+k": () => layout.focus("up"),
    "super+l": () => layout.focus("right"),
    "super+left": () => layout.shrink(0.1),
    "super+right": () => layout.expand(0.1),
    "super+shift+h": () => layout.swap("left"),
    "super+shift+j": () => layout.swap("down"),
    "super+shift+k": () => layout.swap("up"),
    "super+shift+l": () => layout.swap("right"),

    // tags (native navigation: index steps stay in the current
    // namespace; namespace switching cycles the namespaces in use)
    "ctrl+left, super+wheel_up": () => output()?.prevIndex(1, { wrap: 10 }),
    "ctrl+right, super+wheel_down": () => output()?.nextIndex(1, { wrap: 10 }),
    "ctrl+shift+left, super+shift+wheel_up": () =>
      focused()?.shiftIndex(-1, { wrap: 10, follow: true }),
    "ctrl+shift+right, super+shift+wheel_down": () =>
      focused()?.shiftIndex(1, { wrap: 10, follow: true }),
    "ctrl+alt+left, super+mouse_side": () => output()?.prevNamespace(),
    "ctrl+alt+right, super+mouse_extra": () => output()?.nextNamespace(),

    // screenshots
    "super+shift+3": () =>
      ura.shell("dms screenshot full --no-clipboard -d ~/Pictures/Catch"),
    "super+shift+4": () =>
      ura.shell("dms screenshot region --no-confirm --no-clipboard -d ~/Pictures/Catch"),
    "super+ctrl+shift+3": () => ura.shell("dms screenshot full --no-file"),
    "super+ctrl+shift+4": () =>
      ura.shell("dms screenshot region --no-confirm --no-file"),
    "super+shift+o": () => ura.spawn(["screencapture"]),

    // media keys
    "XF86AudioRaiseVolume": () =>
      ura.spawn(["dms", "ipc", "call", "audio", "increment", "5"]),
    "XF86AudioLowerVolume": () =>
      ura.spawn(["dms", "ipc", "call", "audio", "decrement", "5"]),
    "XF86MonBrightnessUp": () =>
      ura.spawn(["dms", "ipc", "call", "brightness", "increment", "5", ""]),
    "XF86MonBrightnessDown": () =>
      ura.spawn(["dms", "ipc", "call", "brightness", "decrement", "5", ""]),
  });

  // Tag selection: super+1..0 selects the index in the current
  // namespace; super+ctrl+1..0 moves the focused window there and
  // follows it there.
  /** @type {Record<string, () => void>} */
  const tagBinds = {};
  for (let index = 1; index <= TAG_COUNT; index++) {
    const key = index === TAG_COUNT ? "0" : String(index);
    tagBinds[`super+${key}`] = () => output()?.selectIndex(index);
    tagBinds[`super+ctrl+${key}`] = () =>
      focused()?.selectIndex(index, { follow: true });
  }
  ura.registerKeybinds(tagBinds);
}
