# Terminal cheat sheet

## fzf

- `Ctrl-T` insert a path from the current directory. `Ctrl-Shift-T` for a recursive list
- `Ctrl-/` toggle that preview pane off when the list itself is what matters.
- `Ctrl-R` fuzzy search shell history.
- `Alt-C` cd into a subdirectory, previewed as a two-level tree.

## Command line editing

- `Esc .` insert the last word of the previous command. Repeat to walk further back through history.
- `Ctrl-X Ctrl-E` open the current command in nvim; save and quit to run it.
- `Right arrow` accept the greyed-out suggestion from history. `Ctrl-E` does the same at the end of a line.
- `Alt-F` accept just the next word of that suggestion.
- `Ctrl-_` undo the last edit to the line.
- `Ctrl-W` delete the word before the cursor, stopping at each path segment.
- `Ctrl-U` clear the line.
- `Ctrl-A` jump to the start of the line.
- `Ctrl-E` jump to the end of the line.

## History

- Type a prefix, then `Up` / `Down` to cycle only commands that start with it.
- Start a command with a leading space to keep it out of history entirely.
- `!!` the previous command.
- `!$` the last argument of the previous command.
- Press space after `!!` or `!$` to expand it in place, so it can be edited before it runs.

## Navigation

- Type a directory name on its own, with no `cd`, to change into it.
- `cd <Tab>` browse subdirectories with the arrow keys.
- `/` in the Tab menu descend into the highlighted directory.
- `...` go up two directories.
- `....` go up three directories.
- `back` return to the directory you came from.
- `dl` go to Downloads.
- `dots` go to the dotfiles repo. `dotfiles` spelled out works too.
- `f.` open the current directory in Finder.
- `f <dir>` open a specific directory in Finder.
- `clip` pipe into the macOS clipboard.

## Finder

- `cmd-down` open the selected folder or file. `Enter` renames it instead, which is the thing that keeps catching you out.
- `cmd-O` the same open, when your hand is already off the arrow keys.

## Vim / Neovim

- `:ba` close all file buffers and leave an empty one beside the file browser; `:ba!` discards unsaved changes.
- `F12` format the entire buffer as JSON in normal mode.
- `Space h d` see every changed file and its diff, VS Code style. The right pane is the real file, so edit it and `:w`.
- `:PrReview 123` read a GitHub PR with the complete changed files beside its diff; accepts a PR number or URL.
- `Ctrl-P` open a file by fuzzy name, like cmd-P in VS Code.
- `Space f g` grep every file as you type, like cmd-shift-F. `Ctrl-Q` inside it sends the hits to the quickfix list.
- `Space ?` the in-editor cheat sheet (`:Halp`) has the rest of the git bindings.
- `Space n` toggle the file browser.
- `Space N` reveal the current file in the file browser.

## jless

- `jless <file>` browse a JSON or YAML document. Reads stdin too, so anything can be piped in.
- `Space` fold or unfold the node under the cursor.
- `c` collapse everything at this level, `e` expand it again.
- `/` search forward, `n` for the next hit.
- `yy` copy the focused value, `yp` copy the path to it.
- `m` switch between data mode and raw line mode.
- `q` quit.

## SQL over a folder of CSVs

- `csvsql` open a SQL shell on the current directory: every CSV becomes a table named after the file, every subdirectory a schema. Also reads tsv, json, parquet, and xlsx.
- `.tables` list the tables and their columns once you are in there. `describe <table>` for the types it guessed.
- `csvsql . -c "select ..."` run one query and exit. Add `-csv` and redirect to write a new file.
- `csvsql --text .` reads every column as text, for a file too messy to type. Cast in the query yourself.
- `csvsql --show .` print the SQL it generated, to paste into a plain `duckdb` session and edit.
- `<leader>r` in the `sql` workspace still runs the open file, sending `.read` when the pane holds duckdb and `\i` when it holds psql.
- `.mode line` one field per line, for rows too wide to read. This is duckdb's `\x`; `.mode duckbox` goes back.
- `<leader>n` close the file browser to give duckdb the width back. It refuses to render a table under 80 columns, so a narrower pane wraps every row.

## AWS

- `aws-login` pick an AWS profile from a list, switch to it, and sign in if needed. Also under `run`.
- `aws-login <profile>` switch to a named profile without the picker.

## Git

- `lazygit` use it.
- `Ctrl-X Ctrl-G` write `git commit -am ''` on the line with the cursor between the quotes; type the message and press enter. Only stages files git already tracks.
- `n` / `N` jump to the next or previous file while paging a diff.
- `git merge-default-into <branch>` catch a remote branch up with the default branch and push it, without touching your working tree.

## cmux

- `cmd-opt-b` Open up the sidebar and checkout vault
- `cmux diff --last-turn` render what an agent changed since its turn started, in a split.

## Claude

- `c` open Claude here, continuing this directory's last session if there is one.
- `c new` open Claude here on a brand new session, ignoring the last one.
- `/dash` see what needs you across every session: questions waiting, PRs to merge or mark ready, your tickets.
- Click `[ Dash ]` above the prompt to toggle the same pane while Claude is busy.
- `/catchup` get a summary of what's been done on this branch's ticket when coming back to it.
- `python3 -I ~/dotfiles/claude/mods/dash/bin/server.py` serve the dash as a web page at http://127.0.0.1:7419.
- `/reply` then `ctrl+g` answer Claude's last message inline, line by line, in nvim.

## Claude subagents

- `madame-curie` write tests for code that already exists, AAA, through the public API, never touching the implementation.
- `douglas-adams` write or rewrite a doc in my voice, brief and verified against the code.

## Claude off this machine

- `claude-cloud <what you want done>` hand a task to a cloud session that keeps working after the laptop is shut, and print the line for picking it up again.
- `claude --teleport <session-id>` pull a cloud session back down and carry on locally.
- `cat ~/.claude/last-cloud-session` get that teleport line back once the terminal has scrolled away.
- `claude --remote-control` drive this session from a phone, which needs the Mac awake and is not the same thing as leaving.

## Codex

- `codex-sync` re-hand Codex the Claude subagents, skills and CLAUDE.md after changing any of them.
- `/agent` switch between the subagent threads running in parallel in a Codex session.
- `codex doctor` find out why Codex is not working: auth, config, sandbox and network on one screen.

## Other coding agents

- `copilot` GitHub's coding agent in the terminal; `copilot update` pulls a new build, brew never does it for you.
- `cursor-agent` Cursor's coding agent in the terminal. The installer also links it as `agent`, a name generic enough to collide, so prefer the long one.

## Chrome profiles

- `hyper-P` jump to the personal profile. Press again to cycle its windows.
- `hyper-D` jump to the dirtlabs profile, same cycling.
- `hs -c 'require("chrome").labels()'` list the profile labels Chrome is stamping on window titles, for when a rename breaks the bindings.

## macOS is stuck

- `opt-ctrl-shift-F5` cursor stuck holding a drag, clicks going nowhere, Finder window that won't close. Releases the drag macOS lost the mouse-up for, whichever button is stuck (middle-button drags hang the same way).
- `hs -c 'require("unstick").release()'` same rescue from a terminal, for when the drag eats the hotkey.
