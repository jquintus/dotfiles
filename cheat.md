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

## Vim / Neovim

- `:ba` close all file buffers and leave an empty one beside the file browser; `:ba!` discards unsaved changes.
- `Space h d` see every changed file and its diff, VS Code style. The right pane is the real file, so edit it and `:w`.
- `:PrReview 123` read a GitHub PR with the complete changed files beside its diff; accepts a PR number or URL.

## Data

- `jless <file>` browse a JSON or YAML document. Reads stdin too, so anything can be piped in.
- `csvsql` open a SQL shell on the current directory: every CSV becomes a table named after the file, every subdirectory a schema. Also reads tsv, json, parquet, and xlsx.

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
- `/reading-list` which files in a pull request to mark as viewed, skim and read closely.

## Chrome profiles

- `hyper-P` jump to the personal profile. Press again to cycle its windows.
- `hyper-D` jump to the dirtlabs profile, same cycling.
- `hs -c 'require("chrome").labels()'` list the profile labels Chrome is stamping on window titles, for when a rename breaks the bindings.
