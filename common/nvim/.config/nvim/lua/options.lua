-- Options are loaded before plugins (vim.pack)

-- leader must be set before plugins are loaded
vim.g.mapleader = " " -- set leader with <Space>
vim.g.maplocalleader = "\\"

-- blink.pairs provides bracket matching; avoid the duplicate builtin matcher.
vim.g.loaded_matchparen = 1

-- Disable Neovim 0.13's built-in directory browser.
vim.g.loaded_nvim_dir_plugin = 1

vim.o.termguicolors = true

local opt = vim.opt
opt.spell = false         -- disable spell
opt.swapfile = false      -- disable swapfile
opt.expandtab = true      -- use space instead of tab
opt.tabstop = 2
opt.shiftwidth = 2        -- use 2 spaces instead of 4
opt.confirm = true        -- confirm before exit an editing buffer
opt.cursorline = true     -- highlight currentline
opt.number = true         -- show line number
opt.relativenumber = true -- use relative line number
opt.wrap = false          -- disable wrap
opt.autoread = true       -- auto reload if file changed
opt.ignorecase = true     -- ignore case when searching
opt.smartcase = true      -- don't ignore case with capitals
opt.undofile = true       -- use undo file to save undo history
opt.undolevels = 10000    -- set undo level to a big value
opt.signcolumn = "yes"    -- always open signcolumn
opt.showmode = false      -- don't show mode, since lualine already does that
opt.smoothscroll = false  -- snacks.scroll handles smooth scrolling
opt.list = true
opt.listchars = {
  tab = "▏ ",
  trail = "·",
  multispace = "· ",
  leadmultispace = "┊ ",
  extends = "→",
  precedes = "←",
  nbsp = "␣",
}
opt.foldlevel = 99        -- keep folds open by default
opt.foldmethod = "manual" -- Treesitter enables expression folding only where supported.
opt.foldtext = ""

opt.title = true -- auto-change the title of TE
opt.titlelen = 0 -- do not shorten title
opt.titlestring = 'nvim %{expand("%:p")}'

-- enable codelens
vim.lsp.codelens.enable(true)

opt.clipboard = "unnamedplus" -- sync clipboard with system

-- enable osc52 to support ssh copy/paste
if vim.env.SSH_TTY then
  vim.g.clipboard = {
    name = "OSC 52",
    copy = {
      ["+"] = require("vim.ui.clipboard.osc52").copy("+"),
      ["*"] = require("vim.ui.clipboard.osc52").copy("*"),
    },
    paste = {
      ['+'] = require('vim.ui.clipboard.osc52').paste '+',
      ['*'] = require('vim.ui.clipboard.osc52').paste '*',
    },
  }
end
