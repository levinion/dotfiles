---@diagnostic disable: undefined-global
local item = hs.json.decode(_cli.args[2])

local wf = hs.window.filter.new():setDefaultFilter {}
local target_windows = wf:getWindows()

for _, win in ipairs(target_windows) do
  if win:id() == item.id then
    win:focus()
    win:application():activate()
    break
  end
end
