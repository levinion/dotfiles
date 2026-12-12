// @ts-check

// Mirrors the old lua/hook.lua.
//
// Notes:
//   * The session environment lives in the `ura-session` wrapper script
//     (see scripts/.local/bin/ura-session); runtime spawns additionally
//     get DISPLAY below, like the old "ready" hook did.
//   * Window rules match `app_id` exactly, so the old `string.match`
//     patterns (which were exact ids in practice) became declarative
//     registerRule entries carrying width/height/center/z_index/focus.

const LAYER_OVERLAY = 100;

const FLOATING_RULES = [
  { app_id: "fzfmenu", width: 1000, height: 600, z_index: LAYER_OVERLAY },
  { app_id: "XEyes", width: 120, height: 80 },
  { app_id: "scrcpy", width: 640, height: 360 },
  { app_id: "mpv", width: 1280, height: 720 },
  { app_id: "xdg-desktop-portal-gtk", width: 1280, height: 720 },
  { app_id: "yazi", width: 1280, height: 720 },
  { app_id: "zenity" },
  { app_id: "btop", z_index: LAYER_OVERLAY },
];

// Started once, as soon as the compositor is ready. This is the "ready"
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
  "xwayland-satellite &",
  "dms run &",
].join("\n");

/**
 * @param {import("ura").ExtensionAPI} ura
 */
export default function (ura) {
  ura.log("ura: dotfiles configuration loaded");

  for (const rule of FLOATING_RULES) {
    ura.registerRule({
      ...rule,
      floating: true,
      center: true,
      focus: true,
    });
  }

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    ura.log("ura hooks: starting session services");
    ura.env.set("DISPLAY", ":0");
    ura.input.setKeyboard({ repeat_rate: 40, repeat_delay: 300 });
    ura.cursor.setTheme("default", 18);
    ura.spawn(["sh", "-c", autostart]);
  };
  // Initial outputs are created before the configuration is loaded, so the
  // event alone is not enough; the timer covers startup and reloads.
  ura.on("compositor.ready", start);

  ura.on("output.resume", () => ura.spawn(["kanshictl", "reload"]));

  // Hide the cursor after 10s idle, show it again on activity
  // (Lua: add_idle_timeout "cursor").
  ura.idle.addTimeout(
    "cursor",
    10,
    () => ura.cursor.setVisible(false),
    () => ura.cursor.setVisible(true),
  );
  // DPMS power-off stage, as in the Lua config (left disabled there):
  // ura.idle.addTimeout("dpms", 600, () => {
  //   for (const output of ura.output.all()) output.setDpms(false);
  // });

  ura.on("window.focus", (e) => e.window?.setBorderColor("#89b4fa"));
  ura.on("window.unfocus", (e) => e.window?.setBorderColor("#00000000"));

}
