---
name: test-doc
description: Write a test, verification or rollout doc that Josh works through step by step, usually across DEV and PROD. Use when he says "create a test doc", "write the rollout steps", "make a test plan", "write a QA checklist", "how do I verify this in dev and prod", or asks for the steps to release and check a change. Opens with a plan matrix and an Inputs section he fills once, then fills every link and value from those inputs, and records every correction in references/preferences.md.
---

# Test doc

**Read `references/preferences.md` first.** It is the record of how Josh wants
these docs written, and it overrides anything below. If
`references/environments.local.md` exists, read it too: it holds the hosts,
admin pages and command wrappers for his current work, and it is machine-local
on purpose.

The doc is a Claude Doc (the docs connector), not a local file, unless he names
another place.

## 0. Requirements: check every one before handing the doc over

Export the doc and check each line below against it. Any miss means the doc is
not ready. Do not hand it over and do not ask him to review it until all pass.

1. Inputs is a table with an Input column, a "Where to get it" column, and one
   column per environment.
2. "Where to get it" holds a link for every environment to the exact page the
   value comes from, and says exactly what to copy or screenshot.
3. Environment cells hold only values. A missing value is an empty cell, so he
   can spot it at a glance. A dash means that environment does not need it.
   Never put instructions in an environment cell.
4. Every Inputs value for an environment I can reach (local, DEV) is filled by
   me, including creating the local test subject when the plan needs one.
5. Every query, command and link in the steps carries the literal id, uuid or
   run id. No `<deal id>`, `<uuid>`, `____` or "(Inputs: …)" pointers.
6. Every Expect line holds the literal value it expects.
7. Every page a step opens is a full clickable link with its host. A page with
   no menu entry says so.
8. Queries filter by id, never by title or name. A subject the test creates
   mid-run gets a slot for its id in the step that creates it.
9. Checkboxes are unticked. He ticks them, even for steps I ran; I say in chat
   which steps I ran.
10. Every value or action I take on his machine or in a shared environment
    (uploads, migrations, branch switches) is stated in chat before or as I do
    it, never discovered later.

## 1. The plan comes first

The doc opens with a short checklist of the whole plan: what happens, in what
order, stripped to one line per step.

- With more than one environment, make it a matrix: one row per step, one
  checkbox column per environment (DEV, PROD), and a column for each thing the
  steps change (what writes go to, what reads come from, what state a table or
  flag is in). Color the state cells so a reader sees the progression at a
  glance.
- Each row's step name is the same name the step's section uses below.

Before writing, raise every wait or soak ("leave it a day") with him: its
length, why, and whether to keep it. A kept wait goes in the plan matrix with
its duration, never only in the middle of the steps.

## 2. Inputs, before any step

Before writing steps, list every value only Josh can get: test deal ids and
uuids in each environment, the well or account to watch, the values to compare
against later. Put a slot for each in an **Inputs** section right after the
plan.

- Ask for all of them at once, in chat, and tell him a screenshot of the page is
  fine for recorded values.
- When he pastes them, fill every link, expectation and comparison in the doc in
  one edit. No placeholder (`<deal id>`, `____`) survives a value he has given.
- A value that only exists after a step runs (a new deal's id) gets a slot in
  that step, and the steps after it are filled once he pastes it.

## 3. Baselines before changes

A check that compares against earlier values needs those values recorded before
the change, in one step that picks the subject by id and records its exact
values. Later checks name the values themselves ("Gross Working Interest:
46.85"), never "the amounts you wrote down".

When nothing was recorded before a change, the check asks only that the data is
there, and names exactly what should appear.

## 4. Steps

- A step is one action. Two clicks on the same page that make one change are one
  step: "Open the PROD flag and set its fallthrough value to `on`."
- Add an "Expect:" line only when there is something to see. A step like "Cut a
  release" or "Set the flag" needs none.
- An Expect line names concrete values or things on screen, never undefined
  words ("small", "most", "looks right"). A threshold is a number with its
  source.
- One fact per bullet: an id, a name and a link each get their own line.
- A section header is never a step.
- Before writing an expectation, check in the code and the data that the page
  actually shows it. Leave out what you cannot verify, and say so.

## 5. Links and commands

- Every page is a full URL with its host, written as a link. Never a relative
  path, never a URL inside code formatting.
- Feature flags are read and changed on the flag admin page, never with SQL.
- Other data checks use SQL filtered by an id he supplies, never a join on a
  title or name.
- Every command that runs a job (a management command, a backfill, a task)
  gets a direct link to its logs, filtered to that command and environment.
- In a set of commands that differ in one value (a shard, an id), put that
  value last on the line, so he can press up and edit only the end.
- Name every table and column in full (`app_model` table names, real column
  names). Never a shorthand of your own ("the records", "the fact table").
  He knows SQL: give a query only when it is more than a count or a lookup by
  id, and never explain the SQL itself.
- Run every query's `EXPLAIN` against a non-production database first. It must
  finish under that database's statement timeout. If it cannot, split it.
- Shell commands are for zsh. Write the `cd` once, then one full command per
  run: no loops, no `&`.

## 6. Structure

- Group by environment: every step for DEV, then every step for PROD. Never pair
  each step's DEV and PROD versions.
- Flag any step that runs an hour or more at the top of the doc.
- Each step that can be undone says how.
- Each release step names the PR and the release it needs.

## 7. Boundaries

- Josh runs every production step. Never query or open production yourself.
- Josh ticks the checkboxes. Never tick them.
- The doc states what to do now. No after-the-fact warnings and no notes about
  how a step changed.

## 8. Before handing it over

Reread the doc as a stranger would: every name defined at first use, every step
naming who acts and where, every link complete. Read each line asking "could he
act on this without asking me what I meant?" Any vague noun ("the count", "the
records", "close to") gets replaced by the exact table, value or page. Then give him the link and the
list of inputs you still need, in one message.

## 9. Learn

Every time he corrects how a test doc was written, append a dated entry to
`references/preferences.md`: the rule, his words if short, and the example.
Keep entries general. This file is in a public repo, so no project names,
internal hosts or domain details; those go in `environments.local.md`.
