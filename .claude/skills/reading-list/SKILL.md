---
name: reading-list
description: Tell Josh which files in a pull request to mark as viewed, which to skim, and which to read closely, in that order. Use when he invokes /reading-list, or asks "reading list", "what do I focus on", "what can I skim", "any highlights on this PR", or pastes a screenshot of GitHub's file tree with the files he has left.
user_invocable: true
---

# /reading-list: what to read in a pull request

Josh reviews in GitHub and marks files "viewed" to clear them out of the way. The list
exists so he can clear the cruft first and spend his time on the files that decide
something. Arguments name the PR (a URL or number). With none, use the PR he is
talking about, or the current branch's.

## 1. Find out what he still has to read

- If he pasted a screenshot or a list of the files he has left, cover only those files.
- Otherwise cover every file in the PR's own diff. For a stacked PR, that is the diff
  against its base, not against main.
- If he has read this PR before, find what was pushed since. GitHub un-marks a viewed
  file when a push touches it, so say what changed in each such file.

## 2. Read the change before you describe it

- Read the diff, then read each changed file at the PR's head commit.
- Name the function a change is in from the file itself. The name after `@@` in a hunk
  header is the function above the change, not the one that contains it.
- Say what the code decides or does. A path with no explanation is not a list entry.

## 3. Write the list, in this order

Start with one line: the PR, its head commit, and CI as a status (running, green, or
red with what failed). Never wait for CI before sending the list.

If something makes a file not worth reading yet, say so first, under "Before you read":
a change that is about to be pushed, a part that breaks one of his known rules, a doc
that is still being rewritten.

Then three groups:

1. **Mark as viewed.** Files he can clear without reading. Give each path in full, with
   one line on what changed. Typical members: wiring and config that passes values
   through, generated files, lockfiles, renames, a deleted field, `models.py` when the
   migration says the same thing, docs he already approved.
2. **Medium.** Files to skim. One line each on what to look for.
3. **Deep dive.** Files to read closely, numbered. For each, name the function or block,
   say what it decides, and say what to check.

Rules for every group:

- Sort each group by full path, A to Z, the order GitHub's file tree shows them, so he
  walks the tree top to bottom without jumping around. Leave that order only when one
  file has to be read before another to make sense, and say why in that item.

- Leave test files out. Name a test only when it is worth reading, and say why.
- For a new or changed table, send him to the migration. `models.py` goes under
  "Mark as viewed".
- One file per bullet, or one function per numbered item. One fact per bullet.
- Write paths he can match against GitHub's tree. Give the folder once when several
  files share it.
- No size labels ("small", "one-liner"). Say what the change is.
- A group with nothing in it is left out. When the PR is small enough that nothing can
  be cleared, say that and list the changes in reading order.

End with anything he needs in order to act on the PR that is not in the code: what it
must merge after, or a decision a reviewer left open. Leave out rollout and apply order
unless he asks.

## 4. When he corrects the list

Fix the list, then add the correction to this file as a rule, in the section it
belongs to, so the next list is right the first time.
