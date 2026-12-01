vim.pack.add({
  { src = "https://github.com/lewis6991/gitsigns.nvim" },
})

require("gitsigns").setup({
  on_attach = function(bufnr)
    return vim.bo[bufnr].filetype ~= "bigfile" and not vim.b[bufnr].bigfile
  end,
})
