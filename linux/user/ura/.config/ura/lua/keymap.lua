ura.keymap.set({ "super+t" }, function()
  ura.api.spawn("foot -e tmux")
end)

ura.keymap.set({ "super+b" }, function()
  ura.api.spawn("firefox-nightly")
end)

ura.keymap.set({ "super+e" }, function()
  ura.api.spawn("foot -a yazi -e yazi")
end)

ura.keymap.set({ "super+shift+r" }, function()
  ura.cmd.reload()
end)

ura.keymap.set({ "super+q" }, function()
  ura.class.UraWindow:current():close()
end)

ura.keymap.set({ "super+space" }, function()
  ura.api.spawn("foot -a fzfmenu -e fzfmenu")
end)

ura.keymap.set({ "alt+space" }, function()
  ura.class.UraWindow:current():toggle_layout("floating")
end)

ura.keymap.set({ "super+shift+e" }, function()
  ura.api.terminate()
end)

ura.keymap.set({ "super+f" }, function()
  ura.class.UraWindow:current():toggle_layout("fullscreen")
end)

ura.keymap.set({ "super+shift+f" }, function()
  ura.class.UraWindow:current():toggle_layout("maximize")
end)

ura.keymap.set({ "ctrl+left", "super+wheelup" }, function()
  ura.api.shift_tag_index(-1)
end)

ura.keymap.set({ "ctrl+right", "super+wheeldown" }, function()
  ura.api.shift_tag_index(1)
end)

ura.keymap.set({ "ctrl+shift+left", "super+shift+wheelup" }, function()
  ura.api.shift_window_tag_index(-1, true)
end)

ura.keymap.set({ "ctrl+shift+right", "super+shift+wheeldown" }, function()
  ura.api.shift_window_tag_index(1, true)
end)

ura.keymap.set({ "ctrl+alt+left", "super+mouseside" }, function()
  ura.api.switch_tag_namespace(-1)
end)

ura.keymap.set({ "ctrl+alt+right", "super+mouseextra" }, function()
  ura.api.switch_tag_namespace(1)
end)

ura.keymap.set({ "super+h" }, function()
  ura.cmd.focus_left()
end)

ura.keymap.set({ "super+l" }, function()
  ura.cmd.focus_right()
end)

ura.keymap.set({ "super+j" }, function()
  ura.cmd.focus_down()
end)

ura.keymap.set({ "super+k" }, function()
  ura.cmd.focus_up()
end)

ura.keymap.set({ "super+left" }, function()
  ura.class.UraWindow:current():shrink(0.1)
end)

ura.keymap.set({ "super+right" }, function()
  ura.class.UraWindow:current():expand(0.1)
end)

ura.keymap.set({ "super+shift+3" }, function()
  ura.api.spawn("dms screenshot full --no-clipboard -d ~/Pictures/Catch")
end)

ura.keymap.set({ "super+shift+4" }, function()
  ura.api.spawn("dms screenshot region --no-confirm --no-clipboard -d ~/Pictures/Catch")
end)

ura.keymap.set({ "super+ctrl+shift+3" }, function()
  ura.api.spawn("dms screenshot full --no-file")
end)

ura.keymap.set({ "super+ctrl+shift+4" }, function()
  ura.api.spawn("dms screenshot region --no-confirm --no-file")
end)

ura.keymap.set({ "super+shift+o" }, function()
  ura.api.spawn("screencapture")
end)

ura.keymap.set({ "super+m" }, function()
  ura.api.spawn("foot -a fzfmenu -e fzfmenu -q 'm '")
end)

ura.keymap.set({ "super+shift+m" }, function()
  ura.class.UraWindow:current():set_tags({})
end)

ura.keymap.set({ "XF86AudioRaiseVolume" }, function()
  ura.api.spawn("dms ipc call audio increment 5")
end)

ura.keymap.set({ "XF86AudioLowerVolume" }, function()
  ura.api.spawn("dms ipc call audio decrement 5")
end)

ura.keymap.set({ "XF86MonBrightnessUp" }, function()
  ura.api.spawn([[dms ipc call brightness increment 5 ""]])
end)

ura.keymap.set({ "XF86MonBrightnessDown" }, function()
  ura.api.spawn([[dms ipc call brightness decrement 5 ""]])
end)

ura.keymap.set({ "super+shift+s" }, function()
  ura.api.spawn("dms ipc call lock lock")
end)

ura.keymap.set({ "super+s" }, function()
  ura.api.spawn("waymium")
end)

ura.keymap.set({ "super+b" }, function()
  local active = ura.api.get_active_tag("")
  ura.api.set_current_tag(active and active.name or ":1")
end)

for i = 1, 10 do
  local key = i == 10 and "0" or tostring(i)
  ura.keymap.set({ "super+" .. key }, function()
    ura.api.set_tag_index(i)
  end)
end
