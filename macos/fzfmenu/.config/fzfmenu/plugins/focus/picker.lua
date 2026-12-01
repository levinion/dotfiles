---@diagnostic disable: undefined-global
local wf = hs.window.filter.new():setDefaultFilter {}
local items = {}

for _, win in ipairs(wf:getWindows()) do
  items[#items + 1] = {
    app = win:application():title(),
    title = win:title(),
    id = win:id(),
  }
end

return #items == 0 and "[]" or hs.json.encode(items)
