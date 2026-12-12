// @ts-check

/** @param {import("ura").ExtensionAPI} ura */
export default function (ura) {
  ura.registerRule(
    [
      { app_id: "fzfmenu", width: 1000, height: 600, z_index: ura.layer.overlay },
      { app_id: "XEyes", width: 120, height: 80 },
      { app_id: "scrcpy", width: 640, height: 360 },
      { app_id: "mpv", width: 1280, height: 720 },
      { app_id: "xdg-desktop-portal-gtk", width: 1280, height: 720 },
      { app_id: "yazi", width: 1280, height: 720 },
      { app_id: "zenity" },
      { app_id: "btop", z_index: ura.layer.overlay },
    ].map((rule) => ({ ...rule, floating: true, center: true, focus: true })),
  );
}
