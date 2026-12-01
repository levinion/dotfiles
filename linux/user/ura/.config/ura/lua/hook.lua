require("builtin.layout").setup()

ura.api.add_idle_timeout("cursor", 10, function()
  ura.api.set_cursor_visible(false)
end, function()
  ura.api.set_cursor_visible(true)
end)

-- ura.api.add_idle_timeout("dpms", 60 * 10, function()
--   for _, output in ipairs(ura.class.UraOutput:all()) do
--     output:set_dpms(false)
--   end
-- end)

ura.hook.add("prepare", function()
  ura.api.set_env("XDG_CURRENT_DESKTOP", "ura")
  ura.api.set_env("XDG_SESSION_TYPE", "wayland")
  ura.api.set_env("WLR_RENDERER", "vulkan")
  ura.api.set_env("WLR_NO_HARDWARE_CURSORS", "0")
  ura.api.set_env("LIBVA_DRIVER_NAME", "nvidia")
  ura.api.set_env("__GLX_VENDOR_LIBRARY_NAME", "nvidia")
  ura.api.spawn("dbus-update-activation-environment --systemd --all")
end)

ura.hook.add("ready", function()
  ura.api.spawn("kanshi")
  ura.api.set_env("DISPLAY", ":0")
  ura.api.spawn("xwayland-satellite")
  ura.api.spawn("wl-paste --watch cliphist store")
  ura.api.spawn("otd-daemon")
  ura.api.spawn("fcitx5 -rd")
  ura.api.spawn("wl-clip-persist -c both --reconnect-tries 3")
  ura.api.spawn("dms run")
  ura.api.set_keyboard_repeat(40, 300)
  ura.api.set_cursor_theme("default", 18)
end)

ura.hook.add("output-resume", function()
  ura.api.spawn("kanshictl reload")
end)

ura.hook.add("window-new", function(e)
  local win = ura.class.UraWindow:new(e.id)
  local app_id = win:app_id()
  assert(app_id)
  local opt = { duration = 0 }
  if string.match(app_id, "fzfmenu") then
    win:set_layout("floating")
    win:resize(1000, 600, opt)
    win:set_z_index(ura.g.layer.overlay)
    win:center(opt)
  elseif string.match(app_id, "XEyes") then
    win:set_layout("floating")
    win:resize(120, 80, opt)
    win:center(opt)
  elseif string.match(app_id, "scrcpy") then
    win:set_layout("floating")
    win:resize(640, 360, opt)
    win:center(opt)
  elseif string.match(app_id, "mpv") then
    win:set_layout("floating")
    win:resize(1280, 720, opt)
    win:center(opt)
  elseif string.match(app_id, "xdg%-desktop%-portal%-gtk") then
    win:set_layout("floating")
    win:resize(1280, 720, opt)
    win:center(opt)
  elseif string.match(app_id, "yazi") then
    win:set_layout("floating")
    win:resize(1280, 720, opt)
    win:center(opt)
    -- elseif string.match(app_id, "com.gabm.satty") then
    -- 	win:set_layout("fullscreen")
    -- 	win:set_z_index(320)
  elseif string.match(app_id, "zenity") then
    win:set_layout("floating")
    win:center(opt)
  elseif string.match(app_id, "btop") then
    win:set_layout("floating")
    win:set_z_index(ura.g.layer.overlay)
    win:center(opt)
  else
    if win:layout() == nil then
      win:set_layout("tiling")
    end
  end

  win:focus()
end)

ura.hook.add("window-focus", function(e)
  local win = ura.class.UraWindow:new(e.id)
  win:set_border_color("#89b4fa")
end)

ura.hook.add("window-unfocus", function(e)
  local win = ura.class.UraWindow:new(e.id)
  win:set_border_color("#00000000")
end)
