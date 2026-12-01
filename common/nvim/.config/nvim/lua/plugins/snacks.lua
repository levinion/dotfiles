vim.pack.add({
  { src = "https://github.com/folke/snacks.nvim" },
})

vim.env.SNACKS_GHOSTTY = "true"

require("snacks").setup({
  bigfile = { enabled = true },
  bufdelete = { enabled = true },
  dim = { enabled = true },
  explorer = { enabled = true, replace_netrw = false },
  indent = { enabled = true },
  -- Kitty graphics protocol image viewer (inline in markdown/html/etc.).
  image = {
    enabled = true,
    -- Display images even if probing failed.
    force = true,
    config = function(opts)
      -- ImageMagick handles EXR, but snacks doesn't list it by default.
      if not vim.list_contains(opts.formats, "exr") then
        table.insert(opts.formats, "exr")
      end
    end,
  },
  lazygit = { enabled = true },
  notifier = {
    enabled = true,
    timeout = 3000,
    top_down = false,
    width = { min = 40, max = 60 },
  },
  picker = {
    enabled = true,
    sources = {
      explorer = {
        -- Match the old neo-tree behavior: show dotfiles/gitignored files,
        -- but hide .git, .DS_Store and PDFs.
        hidden = true,
        ignored = true,
        exclude = { ".git", ".git/**", ".DS_Store", "*.pdf" },
        -- No persistent search box; press / to bring it back temporarily.
        -- Match neo-tree's window.width = 30.
        layout = {
          hidden = { "input" },
          layout = { width = 30, min_width = 30 },
        },
        win = {
          list = {
            keys = { ["/"] = "toggle_input" },
          },
        },
      },
    },
    -- Allow sending picker results to the sidekick pi session with <a-a>.
    actions = {
      sidekick_send = function(...)
        local ok, mod = pcall(require, "sidekick.cli.picker.snacks")
        if ok then
          return mod.send(...)
        end
      end,
    },
    win = {
      input = {
        keys = {
          ["<a-a>"] = { "sidekick_send", mode = { "n", "i" } },
        },
      },
    },
  },
  scope = { enabled = true },
  scroll = { enabled = true },
  statuscolumn = { enabled = true },
  toggle = { enabled = true },
  words = { enabled = true },
  zen = { enabled = true },
  styles = {
    notification = { wo = { wrap = true } },
  },
})

-- Keymaps live here so removing this plugin file removes them as well.

-- picker / notifier
vim.keymap.set("n", "<leader>/", function() Snacks.picker.grep() end, { desc = "Grep root" })
vim.keymap.set("n", "<leader><space>", function() Snacks.picker.files() end, { desc = "Search Files" })
vim.keymap.set("n", "<leader>fb", function() Snacks.picker.buffers() end, { desc = "Buffers" })
vim.keymap.set("n", "<leader>ff", function() Snacks.picker.files() end, { desc = "Find Files" })
vim.keymap.set("n", "<leader>fg", function() Snacks.picker.git_files() end, { desc = "Find Git Files" })
vim.keymap.set("n", "<leader>fr", function() Snacks.picker.recent() end, { desc = "Recent" })
vim.keymap.set("n", "<leader>sj", function() Snacks.picker.jumps() end, { desc = "Jumps" })
vim.keymap.set("n", "<leader>sm", function() Snacks.picker.marks() end, { desc = "Marks" })
vim.keymap.set("n", "<leader>sM", function() Snacks.picker.man() end, { desc = "Man Pages" })
vim.keymap.set("n", "<leader>sk", function() Snacks.picker.keymaps() end, { desc = "Keymaps" })
vim.keymap.set("n", "<leader>sd", function() Snacks.picker.diagnostics_buffer() end, { desc = "Local Diagnostics" })
vim.keymap.set("n", "<leader>sD", function() Snacks.picker.diagnostics() end, { desc = "Root Diagnostics" })
vim.keymap.set("n", "<leader>sc", function() Snacks.picker.commands() end, { desc = "Commands" })
vim.keymap.set("n", "<leader>sC", function() Snacks.picker.colorschemes() end, { desc = "Color Schemes" })
vim.keymap.set("n", "<leader>sn", function() Snacks.notifier.show_history() end, { desc = "Notifications" })
vim.keymap.set("n", "<leader>sh", function() Snacks.picker.help() end, { desc = "Help" })
vim.keymap.set("n", "<leader>sb", function() Snacks.picker.buffers() end, { desc = "Buffers" })
vim.keymap.set("n", "<leader>sq", function() Snacks.picker.qflist() end, { desc = "Quickfix" })
vim.keymap.set("n", "<leader>sl", function() Snacks.picker.lines() end, { desc = "Grep current buffer" })
vim.keymap.set("n", "<leader>h", function() Snacks.picker.command_history() end, { desc = "Command History" })
vim.keymap.set("n", "<leader>un", function() Snacks.notifier.hide() end, { desc = "Dismiss notifications" })
vim.keymap.set("n", "gd", function() Snacks.picker.lsp_definitions() end, { desc = "Goto Definition" })
vim.keymap.set("n", "gD", function() Snacks.picker.lsp_declarations() end, { desc = "Goto Declaration" })
vim.keymap.set("n", "gI", function() Snacks.picker.lsp_implementations() end, { desc = "Goto Implementation" })
vim.keymap.set("n", "gt", function() Snacks.picker.lsp_type_definitions() end, { desc = "Goto Type Definition" })
vim.keymap.set("n", "<leader>cr", function() Snacks.picker.lsp_references() end, { desc = "Goto Reference" })
vim.keymap.set("n", "<leader>ss", function() Snacks.picker.lsp_symbols() end, { desc = "LSP Symbols" })
vim.keymap.set("n", "<leader>sS", function() Snacks.picker.lsp_workspace_symbols() end, { desc = "LSP Symbols" })

-- bufdelete
vim.keymap.set("n", "<leader>bx", function() Snacks.bufdelete() end, { desc = "Delete Buffer" })
vim.keymap.set("n", "<leader>wx", function() Snacks.bufdelete() end, { desc = "Delete Buffer" })

-- lazygit / explorer
vim.keymap.set("n", "<leader>gg", function() Snacks.lazygit() end, { desc = "LazyGit" })
vim.keymap.set("n", "<leader>e", function() Snacks.explorer() end, { desc = "Toggle File Explorer" })

-- toggles (integrated with which-key)
Snacks.toggle.option("spell", { name = "Spelling" }):map("<leader>us")
Snacks.toggle.option("wrap", { name = "Wrap" }):map("<leader>uw")
Snacks.toggle.option("relativenumber", { name = "Relative Number" }):map("<leader>uL")
Snacks.toggle.option("conceallevel", {
  off = 0,
  on = vim.o.conceallevel > 0 and vim.o.conceallevel or 2,
}):map("<leader>uc")
Snacks.toggle.option("background", { off = "light", on = "dark", name = "Dark Background" }):map("<leader>ub")
Snacks.toggle.diagnostics():map("<leader>ud")
Snacks.toggle.line_number():map("<leader>ul")
Snacks.toggle.treesitter():map("<leader>uT")
Snacks.toggle.inlay_hints():map("<leader>uh")
Snacks.toggle.indent():map("<leader>ug")
Snacks.toggle.dim():map("<leader>uD")

-- zen / zoom
vim.keymap.set("n", "<leader>z", function() Snacks.zen() end, { desc = "Zen mode" })
vim.keymap.set("n", "<leader>Z", function() Snacks.zen.zoom() end, { desc = "Zoom" })

-- words: jump between LSP references
vim.keymap.set({ "n", "t" }, "]]", function() Snacks.words.jump(vim.v.count1) end, { desc = "Next Reference" })
vim.keymap.set({ "n", "t" }, "[[", function() Snacks.words.jump(-vim.v.count1) end, { desc = "Prev Reference" })

-- Keep image buffers from being classified as `bigfile` by snacks.bigfile
-- (its catch-all filetype pattern has priority 0). Patterns are Lua patterns.
do
  local pattern = {}
  for _, ext in ipairs(Snacks.config.get("image").formats) do
    pattern[".*%." .. ext] = { "image", { priority = 1 } }
  end
  vim.filetype.add({ pattern = pattern })
end

-- image ---------------------------------------------------------------------
-- Snacks keeps image placements private, so track them to support zooming.
local tracked = setmetatable({}, { __mode = "v" })
do
  local Placement = require("snacks.image.placement")
  local new = Placement.new
  ---@diagnostic disable-next-line: duplicate-set-field
  Placement.new = function(buf, src, opts)
    local placement = new(buf, src, opts)
    tracked[placement.id] = placement
    return placement
  end
end

local image_scales = setmetatable({}, { __mode = "k" })
local image_bases = setmetatable({}, { __mode = "k" })

---@param buf number
local function placements(buf)
  local ret = {} ---@type snacks.image.Placement[]
  for _, p in pairs(tracked) do
    if p.buf == buf and p:ready() then
      ret[#ret + 1] = p
    end
  end
  return ret
end

---@param factor number
local function image_zoom(factor)
  local buf = vim.api.nvim_get_current_buf()
  local list = placements(buf)
  if #list == 0 then
    vim.notify("No image in this buffer", vim.log.levels.INFO)
    return
  end
  for _, p in ipairs(list) do
    local loc = p._state and p._state.loc or {}
    if not image_bases[p] then
      image_bases[p] = {
        width = p.opts.width or loc.width or 40,
        height = p.opts.height or loc.height or 20,
      }
    end
    local base = image_bases[p]
    local scale = math.max(0.2, math.min(8, (image_scales[p] or 1) * factor))
    image_scales[p] = scale
    p.opts.width = math.max(2, math.floor(base.width * scale + 0.5))
    p.opts.height = math.max(1, math.floor(base.height * scale + 0.5))
    p:update()
  end
  vim.cmd.redraw()
end

vim.api.nvim_create_autocmd("FileType", {
  pattern = "image",
  callback = function(ev)
    vim.keymap.set("n", "+", function() image_zoom(1.25) end, { buffer = ev.buf, desc = "Image zoom in" })
    vim.keymap.set("n", "=", function() image_zoom(1.25) end, { buffer = ev.buf, desc = "Image zoom in" })
    vim.keymap.set("n", "-", function() image_zoom(0.8) end, { buffer = ev.buf, desc = "Image zoom out" })
    vim.keymap.set("n", "_", function() image_zoom(0.8) end, { buffer = ev.buf, desc = "Image zoom out" })
  end,
})

-- Preview the image at the cursor (markdown, html, ...) in a floating window.
vim.keymap.set("n", "<leader>ip", function() Snacks.image.hover() end, { desc = "Preview image at cursor" })
vim.keymap.set("n", "<leader>i+", function() image_zoom(1.25) end, { desc = "Image zoom in" })
vim.keymap.set("n", "<leader>i-", function() image_zoom(0.8) end, { desc = "Image zoom out" })
