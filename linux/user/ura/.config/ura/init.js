// @ts-check

import animations from "ura/animations";
import layouts from "ura/layouts";
import keybinds from "./lib/keybinds.js";
import rules from "./lib/rules.js";

/** @param {import("ura").ExtensionAPI} ura */
export default function (ura) {
  const layout = ura.use(layouts, { inner: 10, outer: 10 });
  ura.use(animations, { duration: 200, easing: ura.animation.easings.easeOutCubic });

  ura.env.set("DISPLAY", ":0");
  ura.input.setKeyboard({ repeat_rate: 40, repeat_delay: 300 });
  ura.cursor.setTheme("default", 18);

  ura.on("window.focus", (e) => e.window?.setBorderColor("#89b4fa"));
  ura.on("window.unfocus", (e) => e.window?.setBorderColor("#00000000"));
  ura.on("output.resume", () => ura.spawn(["kanshictl", "reload"]));

  ura.idle.addTimeout(
    "cursor",
    10,
    () => ura.cursor.setVisible(false),
    () => ura.cursor.setVisible(true),
  );

  ura.on("compositor.ready", () => {
    for (const cmd of [
      ["dbus-update-activation-environment", "--systemd", "--all"],
      ["kanshi"],
      ["wl-paste", "--watch", "cliphist", "store"],
      ["fcitx5", "-rd"],
      ["wl-clip-persist", "-c", "both", "--reconnect-tries", "3"],
      ["xwayland-satellite"],
      ["dms", "run"],
    ]) {
      ura.spawn(cmd);
    }
  });

  rules(ura);
  keybinds(ura, layout);
}
