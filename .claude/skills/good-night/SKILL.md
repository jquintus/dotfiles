---
name: good-night
description: Josh is leaving for the night and wants the current ticket finished by morning without him. Use when he invokes /good-night, or says "I have to leave", "I'm heading out", "finish this by morning", "take your best guess, I can't answer questions". Runs the work to a pr-prep'd PR, decides every open question itself and records the decision, keeps itself awake across background jobs, and leaves a morning summary.
user_invocable: true
---

# /good-night: finish unattended by morning

Josh is gone until morning and cannot answer anything. The deliverable is a PR that
`/pr-prep` has driven to ready (CI green, Copilot threads resolved, no team request),
linked on its ticket, plus one summary message he reads when he's back.

Arguments, if any, name the ticket or add constraints ("no Copilot", "stack on #123").
Otherwise the work is whatever this session is already doing.

## 1. Record the authorization (first, before anything else)

Write a `project` memory named `<ticket>-overnight-plan` with today's local date and time:
what is authorized (finish the build, push a draft PR, link it, run `/pr-prep`), the
deadline ("by morning"), and what is NOT authorized (see gates below). Add its line to
`MEMORY.md`. Append a timestamped `**Status …**` line to it at each milestone so a
resumed or compacted session knows where things stand.

## 2. Decide, don't ask

- Every question gets a best guess. Pick the option a careful reviewer would least
  likely reverse; prefer the narrower, reversible choice when it is a coin flip.
- Log each decision the moment you make it, as one line: the question, what you chose,
  why, and how to reverse it. Keep the log in the memory file from step 1.
- Do not ask questions in chat, open AskUserQuestion, or stop at a plan gate. If a skill
  you are running has an approval gate, treat this command as the approval, as long as
  the plan stays within the scope he already agreed to. If the plan grows past that
  scope, take the narrower plan and log the wider option as a decision for him.
- Never narrow scope just to avoid a decision. Do the whole ticket.

A blocker is not a question, so it gets no guess. A blocker is a missing credential, a
tool or service that fails, an environment that won't start, or a spec that contradicts
itself or the code on what the ticket must do. Don't stub, skip or weaken a check to get
past one. Record it in the memory file with the exact error and what you tried, then keep
going on everything that doesn't depend on it. A gap that a reasonable guess fills is
still a decision, not a blocker.

## 3. Never go idle

- Every time work moves to the background (a workflow, an agent, CI, Copilot), schedule
  a `ScheduleWakeup` fallback in the same response with a prompt that names the next
  steps. Use the job's expected runtime, or 600-1200s when unknown.
- When a skill asks for periodic status lines, keep posting them. Prefix each with local
  wall-clock time.
- On every wakeup: check the job, act on it, reschedule. A turn may only end with a
  wakeup or cron pending, until the summary in step 6 is posted.

## 4. Drive to the finish line

1. Finish the implementation and its verification, using the repo's own acceptance
   criteria (tests, lint, typecheck).
2. Push via `/pr-push` as a **draft** PR on a `jq/` branch. Put the decision log under a
   `## Decisions made overnight` heading in the PR body.
3. Link the PR on the Linear ticket (`save_issue` `links`) and keep the ticket's Status
   section current. Do not post prose comments on the ticket.
4. Run `/pr-prep` to completion: CI green, Copilot requested and every thread answered,
   marked ready. If the change spans two repos, ship both PRs and prep both.

## 5. Morning check

The goal is that every open PR is mergeable when he starts his day.

Before ending the night, schedule a one-shot `CronCreate` for 7:15 AM local on the next
weekday (a Friday night's check runs Monday at 7:15 AM). Never earlier: he is asleep, and
test runs on his laptop are loud. Everything it runs finishes before 8:30 AM, so nothing
heavy runs on his machine while he works.

- It fixes anything that blocks a merge and that it can settle without him, such as red
  CI or a merge conflict with the base branch, and pushes the fixes. For a stack, it
  carries each fix up through every PR above it.
- It merges the base branch only to resolve a conflict. Merging when there is none only
  restarts CI and makes him wait, because GitHub merges the base anyway. It pushes
  nothing else.
- After a merge it reruns the affected tests and every slow local check the PR already
  needed, such as a long regression suite (with a fresh baseline at
  the new main), and confirms CI is green again. With nothing to fix, it changes nothing
  and reruns nothing.
- When something blocks a fix (a missing credential, a broken tool, a failure it can't
  diagnose, a review comment it can't interpret), it leaves that PR alone and reports the
  blocker, with the error and what it tried. It doesn't guess around it.

As its last step it deletes the `<ticket>-overnight-plan` memory file and its `MEMORY.md`
line. The decision log already lives in the PR body under `## Decisions made overnight`.

## 6. Gates that still hold

He has not approved these, so leave them for him even in away mode:
- Merging, deploying, requesting the engineering team, or posting Atlantis commands.
- Anything touching prod, mutating a database, or running interactive auth.
- Deleting data or other people's branches.

If the work can't go on without one of these, stop that line of work, write down why in
the memory file, and keep going on everything else.

## 7. Morning summary

The final message, standing alone (he reads only this):
- **Bottom line:** done or not, with the PR link(s), CI state, and Copilot state.
- **Decisions to review:** the log, one line each, with how to reverse it.
- **Needs you:** each item that hit a gate, with a recommended action.
- **Blockers:** each one, with its error, what you tried, and what would unblock it.
- **Ticket:** its current state, and the note that it moves to Done when he merges.

Stop the heartbeat (`ScheduleWakeup` `stop: true`) and delete any crons you made that
are no longer needed.
