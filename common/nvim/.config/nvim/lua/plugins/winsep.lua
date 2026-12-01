vim.pack.add({
  { src = "https://github.com/nvim-zh/colorful-winsep.nvim" },
})

require("colorful-winsep").setup({
  border = "single",
  excluded_ft = { "packer", "TelescopePrompt", "mason" },
  highlight = nil,
  animate = { enabled = false },
  colors = { "#89b4fa" }, -- catppuccin mocha blue
})

vim.keymap.set("n", "<leader>uf", function()
  require("colorful-winsep").toggle()
end, { desc = "Toggle focus ring" })
