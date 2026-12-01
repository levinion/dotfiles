vim.pack.add({
  { src = "https://github.com/nvim-lualine/lualine.nvim" },
  { src = "https://github.com/echasnovski/mini.icons" },
})

local function sidekick_cli()
  local ok, status = pcall(require, "sidekick.status")
  if not ok then return "" end
  local sessions = status.cli()
  if #sessions == 0 then return "" end
  return " " .. (#sessions > 1 and #sessions or "")
end

require("lualine").setup({
  options = {
    theme = "auto",
    component_separators = { left = "|", right = "|" },
    section_separators = { left = "", right = "" },
  },
  sections = {
    lualine_b = { "branch", "diff" },
    lualine_x = {
      {
        sidekick_cli,
        cond = function()
          local ok, status = pcall(require, "sidekick.status")
          return ok and #status.cli() > 0
        end,
        color = "Special",
      },
      "filesize",
      "encoding",
      "filetype",
    },
  },
})
