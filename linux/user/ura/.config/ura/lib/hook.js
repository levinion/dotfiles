// @ts-check

// Mirrors the old lua/hook.lua.
//
// Notes on the migration:
//   * `set_env()` no longer exists; the session environment now lives in the
//     `ura-session` wrapper script (see scripts/.local/bin/ura-session).
//   * Border colouring on focus/unfocus is not part of the 0.3 script API.
//   * The cursor-hiding idle timeouts have no script API yet either.
//   * Window rules match `app_id` exactly, so the old `string.match` patterns
//     became one rule per application id.

const LAYER_OVERLAY = 100;

/** @type {{ app_id: string, size?: [number, number], overlay?: boolean }[]} */
export const floating = [
  { app_id: "fzfmenu", size: [1000, 600], overlay: true },
  { app_id: "XEyes", size: [120, 80] },
  { app_id: "scrcpy", size: [640, 360] },
  { app_id: "mpv", size: [1280, 720] },
  { app_id: "xdg-desktop-portal-gtk", size: [1280, 720] },
  { app_id: "yazi", size: [1280, 720] },
  { app_id: "zenity" },
  { app_id: "btop", overlay: true },
];

// Started once, as soon as the first output is available. This is the "ready"
// hook from the Lua configuration; `otd-daemon` was dropped because it is not
// part of the desktop set any more.
//
// Ura 0.3 re-runs init.js on `ura reload` (and on every output add), so the
// marker set by `ura-session` keeps the services from being started twice in
// the same compositor process.
const autostart = [
  "marker=\"${URA_SESSION_MARKER:-$XDG_RUNTIME_DIR/ura-autostart}\"",
  '[ -e "$marker" ] && exit 0',
  'touch "$marker"',
  "dbus-update-activation-environment --systemd --all",
  "kanshi &",
  "wl-paste --watch cliphist store &",
  "fcitx5 -rd &",
  "wl-clip-persist -c both --reconnect-tries 3 &",
  "DISPLAY=:0 xwayland-satellite &",
  "dms run &",
].join("\n");

/**
 * Center a floating window on its output and optionally raise it.
 * @param {import("ura").ExtensionAPI} ura
 * @param {import("ura").WindowHandle} win
 * @param {{ size?: [number, number], overlay?: boolean }} rule
 */
function place(ura, win, rule) {
  const output = ura.output.get(win.output) ?? ura.output.focused();
  const width = rule.size?.[0] ?? win.width;
  const height = rule.size?.[1] ?? win.height;
  if (output && width > 0 && height > 0) {
    win.setGeometry(
      Math.round(output.usable_x + (output.usable_width - width) / 2),
      Math.round(output.usable_y + (output.usable_height - height) / 2),
      width,
      height,
      { duration: 0 }
    );
  }
  if (rule.overlay) win.setZIndex(LAYER_OVERLAY);
}

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
  ura.log("ura: dotfiles configuration loaded");

  for (const rule of floating)
    ura.registerRule({ app_id: rule.app_id, floating: true });

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    ura.log("ura hooks: starting session services");
    ura.spawn(["sh", "-c", autostart]);
  };
  // Initial outputs are created before the configuration is loaded, so the
  // event alone is not enough; the timer covers startup and reloads.
  ura.once("output.add", start);
  ura.timer.after(800, start);

  ura.on("output.resume", () => ura.spawn(["kanshictl", "reload"]));

  ura.on("window.map", ({ id }) => {
    const win = ura.window.get(id);
    if (!win) return;
    const rule = floating.find((item) => item.app_id === win.app_id);
    if (rule) place(ura, win, rule);
    win.focus();
  });
}
