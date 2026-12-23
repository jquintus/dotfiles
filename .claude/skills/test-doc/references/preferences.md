# Josh's test-doc preferences

Append a dated entry under "Learned in use" every time he corrects how a test
doc was written. Keep entries general: this repo is public. No project details,
internal hosts, or names.

## Learned in use

- **2026-12-10 — Plan matrix first.** The doc's first content is a high-level
  checklist of the plan; with several environments, a matrix of steps by
  environment with the state each step leaves behind.
- **2026-12-10 — Inputs up front.** Ask for every id, uuid and baseline at once
  so he gathers them in one sitting and pastes them (often as screenshots); then
  fill every link and value in the doc in one pass. Placeholders filled one at a
  time over a session wasted his time.
- **2026-12-10 — No comparison without a recorded baseline.** "Expect: the same
  amounts as before the release", with no earlier step choosing the subject and
  recording its values, was called out as impossible to do.
- **2026-12-10 — One step can hold two clicks.** "Open the flag" and "set its
  value and save" are one step. Picking a subject and recording its values are
  one step.
- **2026-12-10 — Not every step needs Expect.** "Cut a release" and "Set the
  flag" stand alone.
- **2026-12-10 — Flags through their UI.** Flags have a purpose-built admin page;
  SQL against the flag table is the wrong tool even where SQL is otherwise
  preferred.
- **2026-12-10 — No undefined thresholds.** "Expect: a small number" got "There's
  no definition of small." Give the number and where it comes from.
- **2026-12-10 — Queries take an id.** Ask for the id; never join on a title.
- **2026-12-10 — One command per run.** Several shards or runs are written as one
  full command each, with the `cd` once, never a loop or `&`.
- **2026-12-10 — Queries must fit the timeout.** A check query that times out on
  a large table is a broken step; test it first and split it if needed.
- **2026-12-10 — Expect what the change can break.** "Expect: the page's tabs
  appear" was called dumb: the tabs are static and render whatever the change
  does. An expectation must check something that
  would differ if the change were wrong, such as specific values read through
  the changed path.
- **2026-12-10 — Record from his screenshots.** When he pastes screenshots of a
  page, turn every value relevant to the change into named Expect lines on each
  later step that revisits that page, with the page link carrying the same
  view (case, filters) as the screenshot.
- **2026-12-10 — Name the table, not a phrase.** "The total number of PROD
  records" was unclear. A number that comes from the database names its table.
- **2026-12-10 — He knows SQL; he does not know my names.** Give the full table
  and column names (`app_model`), never a shorthand ("the PROD
  records", "the fact table"), and never spell out trivial SQL like `SELECT
  count(*)` for him. Ambiguous names are what make each step slow: he spent an
  hour on steps that should have taken five minutes. This level of precision is
  the bar for every line of the doc.
- **2026-12-10 — The varying argument goes last.** When several commands differ
  in one value (a shard number, an id), put that value at the end of the line:
  `--shard-count 4 --shard 0`, not `--shard 0 --shard-count 4`. He pastes the
  first command, then presses up and edits only the last characters for the
  next run.
- **2026-12-10 — Every command gets a logs link.** Each management command or
  job a step runs carries a direct link to its logs, filtered to that command's
  log lines and environment. When the run's own id is not known until it starts,
  filter on the command's log messages instead.
- **2026-12-10 — Use the standard success and failure lines.** When the code logs
  a standard pair such as `end` and `error`, the Expect line names those, says
  which means success, and never points at a custom "finished" message.
- **2026-12-10 — No "the value you wrote down".** Every Expect line holds the
  literal value. If a recording slot is still blank when its value is needed,
  get the value or drop the check; never point a later step back at a blank.
- **2026-12-10 — A comparison must be able to fail.** "Below the lowest fact id
  in the table" was useless because the lowest id is 1. Before writing a bound,
  check that the right and wrong outcomes fall on opposite sides of it, and
  scope the query to the subject under test.
- **2026-12-10 — Agree on waits before writing.** "Leave PROD on the new path
  for a day" sat in the middle of the doc as a 24-hour-plus optional step. Any
  wait or soak is raised with him before the doc is written, with its length and
  why. If he keeps it, it goes in the plan matrix at the top with the duration.
- **2026-12-10 — UI steps name the exact element and the exact sign.** "Hover an
  amount cell" with an Expect about ids was too vague. Name the page, the cell,
  what to read (the link's last number), and the literal values that mean pass
  and fail.
- **2026-12-10 — He runs the test himself.** Never "wait for the next real
  upload" or "ask someone to run one". He creates test deals and runs jobs in
  every environment. Write the step as the action he takes, with a slot for the
  id it produces, and scope later checks to that id rather than "the newest rows".
- **2026-12-10 — Resync the doc when the code changes.** A migration renamed by
  a merge (0015 to 0016) left the doc's `django_migrations` check pointing at a
  name that no longer existed. Whenever a PR the doc covers is rebased, merged
  or renumbered, grep the doc for every migration name, command, flag key and
  file path it mentions and update them in the same pass.
- **2026-12-10 — Start slow steps first.** A step that runs on its own for a
  while (an upload that ingests for about 15 minutes, a backfill, a deploy) goes
  as early in its section as its prerequisites allow, with its duration and "do
  the next steps while it runs". Checks of existing data fill that time.
- **2026-12-10 — One checkbox per expected value.** When a step lists several
  values to confirm, make the list a checklist so each value gets its own box.
  Josh ticks them one at a time as he finds each on the page.
- **2026-12-10 — Link dashboards, and plan new ones.** Where a step's effect shows
  on a dashboard (disk freed by a dropped table, error rates after a deploy,
  queue depth during a backfill), link the dashboard in that step with what to
  look for. If no dashboard shows what the rollout needs to watch, say so when
  writing the plan and propose a new one, built before the rollout starts.
- **2026-12-11 — Two states get a checkbox.** A plan-matrix cell that is only
  done or not done (each DEV and PROD column) is a checkbox, not a status
  dropdown. Use a dropdown only when a cell needs more than two states.
- **2026-12-11 — The summary under the plan says what changes, not when.** Keep
  it to a few bullets stating the end state (which tables are deleted, what
  can't be undone). No step or PR numbers there; the plan table and the steps
  carry the when.
- **2026-12-11 — Write each section for its reader.** Before writing a section,
  name who reads it and why. The top of the doc is the overview: what is
  happening and the goal (the end state, such as which tables are deleted).
  Preconditions, timings, undo paths and dashboards belong in the steps where
  they apply, never in the overview.
- **2026-12-11 — Inputs is a form, not prose.** One line saying what to do
  ("Fill every empty cell before PR 1 ships"), then a table: Input, Where to get
  it, then one column per environment (Local, DEV, PROD). An empty cell is an
  unfilled value; a dash means that environment does not need it. Queries the
  table points at sit under it, each introduced by a full sentence.
- **2026-12-11 — Every line is a full sentence that stands alone.** No
  "The runs the backfill will write, the PROD equivalent of DEV's 848:"
  fragments, no labels that only make sense after rereading the prose above.
- **2026-12-11 — Get each section right the first time.** Josh should not have
  to correct section by section. Before handing over, reread every section for
  its reader and purpose, sentence form, and plan-vs-step placement.
- **2026-12-11 — A test-deal switch covers every environment.** When Josh names
  the deal to test with, replace the old deal everywhere: Inputs for every
  environment, every step's ids, uuids, run ids, links and expected counts.
  A deal named after another ticket is never this ticket's test deal.
- **2026-12-11 — Fill every Input I can reach, and put literal ids in every
  query.** Josh gives the ids once. Every Inputs cell for every environment I
  can reach (local and DEV) is mine to fill before handing the doc over,
  including creating the local test subject when the plan needs one. Every
  query and link in the steps carries the literal id, uuid or run id, never a
  `<deal id>` placeholder for him to substitute. Only a subject the test itself
  creates mid-run may have a slot, and I say so when handing over.
- **2026-12-11 — Every value says where it came from, with a link, without
  filling the cell.** Dropping the "Where to get it" column and putting
  instructions in empty environment cells broke the at-a-glance view of what is
  missing. Links and instructions live in "Where to get it"; environment cells
  hold only values. These rules are now the gate in SKILL.md section 0, because
  they had to be repeated several times in one session.
