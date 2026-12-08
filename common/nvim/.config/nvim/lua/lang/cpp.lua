-- vim.lsp.config("clangd", {
--   cmd = {
--     "clangd",
--     "--clang-tidy",
--     "--all-scopes-completion",
--     "--completion-style=detailed",
--     "--header-insertion=never",
--     "--pch-storage=disk",
--     "--log=error",
--     "--j=12",
--     "--background-index",
--     "--function-arg-placeholders=0",
--     "--fallback-style=llvm",
--     "--query-driver=**",
--     "--suggest-missing-includes",
--     "--cross-file-rename",
--     "--header-insertion-decorators",
--   },
--   init_options = {
--     compilationDatabasePath = "./build",
--     usePlaceholders = true,
--     completeUnimported = true,
--     clangdFileStatus = true,
--   },
-- })
--
-- vim.lsp.enable("clangd")

vim.lsp.enable("clice")

-- clice 的编译上下文：一个头文件用哪个源文件的命令编译，一个源文件可选的 compile command，
-- 以及按 clice.toml 的 configuration 标签切换 build 配置。命令由 nvim-lspconfig 的
-- clice config 在 attach 时注册，这里只补 buffer 局部键位（不要覆盖它的 on_attach）。
vim.api.nvim_create_autocmd("LspAttach", {
  callback = function(args)
    local client = vim.lsp.get_client_by_id(args.data.client_id)
    if not (client and client.name == "clice") then return end
    local mappings = {
      ["<leader>cx"] = { "LspCliceShowContext", "Show compilation context" },
      ["<leader>cs"] = { "LspCliceSwitchContext", "Switch compilation context" },
      ["<leader>cR"] = { "LspCliceResetContext", "Reset to automatic context" },
      ["<leader>cC"] = { "LspCliceSwitchConfiguration", "Switch build configuration" },
    }
    for lhs, spec in pairs(mappings) do
      vim.keymap.set("n", lhs, "<cmd>" .. spec[1] .. "<cr>", { buffer = args.buf, desc = spec[2] })
    end
  end,
})
