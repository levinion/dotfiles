vim.pack.add({
  { src = "https://github.com/folke/sidekick.nvim", version = vim.version.range(">=2.2.0") },
})

require("sidekick").setup({
  -- No copilot-language-server installed: use the CLI integration only.
  nes = { enabled = false },
  cli = {
    picker = "snacks",
    watch = true,
    mux = {
      enabled = true,
      backend = "tmux",
      create = "terminal",
    },
    tools = {
      -- --continue resumes the most recent session for the current directory
      -- (sidekick starts the tmux session with cwd = current nvim cwd).
      -- pi's fullscreen TUI handles scrolling itself, so don't let sidekick
      -- intercept the wheel / <c-q>.
      pi = { cmd = { "pi", "--continue" }, native_scroll = true },
      -- agy (Antigravity CLI) keeps its output on the normal screen, so
      -- sidekick's tmux scrollback works (native_scroll = false by default).
      agy = { cmd = { "agy", "--continue" } },
    },
    win = {
      layout = "right",
      split = { width = 50 },
      keys = {
        -- <c-q> (default) leaves terminal mode, then global normal-mode
        -- keymaps work again; <cr>/i goes back to the agent.
        -- Navigate windows from terminal mode; falls back to the agent at edges.
        nav_down = { "<c-j>", "nav_down", mode = "t", expr = true },
        nav_up = { "<c-k>", "nav_up", mode = "t", expr = true },
        nav_right = { "<c-l>", "nav_right", mode = "t", expr = true },
      },
    },
  },
})

local cli = require("sidekick.cli")

-- Agent switching ------------------------------------------------------------
local agents = { "pi", "agy" }

local function current_index()
  local want = vim.g.sidekick_agent
  for i, name in ipairs(agents) do
    if name == want then
      return i
    end
  end
  return 1
end

local function current_agent()
  return agents[current_index()]
end

---@param name? string
local function activate(name)
  name = name or current_agent()
  -- only one agent panel at a time
  for _, other in ipairs(agents) do
    if other ~= name then
      cli.hide({ name = other })
    end
  end
  cli.toggle({ name = name, focus = true })
end

local function switch_agent(step)
  local index = (current_index() - 1 + step) % #agents + 1
  vim.g.sidekick_agent = agents[index]
  activate(agents[index])
  vim.notify("Agent: " .. agents[index], vim.log.levels.INFO)
end

---@param msg string
local function send(msg)
  cli.send({ msg = msg, filter = { name = current_agent() } })
end

vim.g.sidekick_agent = current_agent()

-- Keymaps --------------------------------------------------------------------
vim.keymap.set("n", "<leader>aa", function()
  activate()
end, { desc = "Toggle agent" })
vim.keymap.set("n", "<leader>aA", function()
  switch_agent(1)
end, { desc = "Switch agent (pi/agy)" })
vim.keymap.set("n", "<leader>as", cli.select, { desc = "Select CLI" })
vim.keymap.set("n", "<leader>at", function()
  send("{this}")
end, { desc = "Send this to agent" })
vim.keymap.set("x", "<leader>av", function()
  send("{selection}")
end, { desc = "Send selection to agent" })
vim.keymap.set("n", "<leader>af", function()
  send("{file}")
end, { desc = "Send file to agent" })
vim.keymap.set("n", "<leader>ap", cli.prompt, { desc = "Sidekick prompt" })
vim.keymap.set({ "n", "t", "i", "x" }, "<c-.>", cli.focus, { desc = "Focus agent" })
