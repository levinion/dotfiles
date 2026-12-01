vim.api.nvim_create_autocmd("BufReadCmd", {
  -- snacks.image handles pdf/bmp; keep only formats it does not take over.
  pattern = { "*.hdf5", "*.obj" },
  callback = function(args)
    local bufnr = args.buf

    vim.bo[bufnr].buftype = "nofile"
    vim.bo[bufnr].bufhidden = "hide"
    vim.bo[bufnr].swapfile = false

    vim.api.nvim_buf_set_lines(bufnr, 0, -1, false, {
      "<Binary File>",
    })

    vim.bo[bufnr].readonly = true
    vim.bo[bufnr].modifiable = false
  end,
})
