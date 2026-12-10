// @ts-check

// Mirrors the old lua/keymap.lua.
//
// Dropped during the migration:
//   * `switch_tag_namespace` bindings (ctrl+alt+left/right, super+mouse_side/
//     mouse_extra): tags are plain strings in 0.3, so namespaces are expressed
//     directly, e.g. `output.select(["web:1"])`.
//   * the `waymium` launcher (super+s).
//   * the second `super+b` registration from the old file (tag reset); the
//     browser binding below is the one that stayed.

const TAG_COUNT = 10;

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {string} command
 */
const shell = (ura, command) => ura.spawn(["sh", "-c", command]);

/**
 * @param {import("ura").OutputHandle | null} output
 */
function tag_index(output) {
  const tag = output?.tags?.[0] ?? ":1";
  const match = /:(\d+)$/.exec(tag);
  return match ? Number(match[1]) : 1;
}

/** @param {number} index */
function wrap(index) {
  return ((index - 1 + TAG_COUNT) % TAG_COUNT) + 1;
}

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {number} index
 */
function select_tag(ura, index) {
  ura.output.focused()?.select([String(wrap(index))]);
}

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {number} index
 */
function move_focused_tag(ura, index) {
  ura.window.focused()?.setTags([String(wrap(index))]);
}

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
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
  ura.registerKeybind("alt+space", () => {
    const win = focused();
    if (win) win.setFloating(!win.floating);
  });
  ura.registerKeybind("super+f", () => {
    const win = focused();
    if (win) win.setFullscreen(!win.fullscreen);
  });
  ura.registerKeybind("super+shift+f", () =>
    ura.runCommand("layout.toggle", { name: "monocle" })
  );
  ura.registerKeybind("super+shift+m", () => focused()?.setTags([]));

  // layout
  const directions = { h: "left", j: "down", k: "up", l: "right" };
  for (const [key, direction] of Object.entries(directions)) {
    ura.registerKeybind(`super+${key}`, () =>
      ura.runCommand(`layout.focus_${direction}`)
    );
  }
  ura.registerKeybind("super+left", () => ura.runCommand("layout.shrink"));
  ura.registerKeybind("super+right", () => ura.runCommand("layout.expand"));

  // tags
  ura.registerKeybind(["ctrl+left", "super+wheel_up"], () =>
    select_tag(ura, tag_index(ura.output.focused()) - 1)
  );
  ura.registerKeybind(["ctrl+right", "super+wheel_down"], () =>
    select_tag(ura, tag_index(ura.output.focused()) + 1)
  );
  ura.registerKeybind(["ctrl+shift+left", "super+shift+wheel_up"], () =>
    move_focused_tag(ura, tag_index(ura.output.focused()) - 1)
  );
  ura.registerKeybind(["ctrl+shift+right", "super+shift+wheel_down"], () =>
    move_focused_tag(ura, tag_index(ura.output.focused()) + 1)
  );
  for (let index = 1; index <= TAG_COUNT; index++) {
    const key = index === TAG_COUNT ? "0" : String(index);
    ura.registerKeybind(`super+${key}`, () => select_tag(ura, index));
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
