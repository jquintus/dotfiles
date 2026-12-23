#!/bin/bash

###############################################################################
# Script Name: prune-branches.sh
# Description: This script cleans up local branches that no longer have a
#              corresponding remote branch, and branches whose GitHub pull
#              request has merged.
# Author: Josh Quintus
# Source: https://stackoverflow.com/questions/7726949/remove-tracking-branches-no-longer-on-remote
# Usage: Run this script to fetch updates from the remote repository and 
#        remove local branches whose tracking branches have been deleted.
#        Branches with a merged pull request are removed only when every local
#        commit is in that pull request. This part needs the gh CLI.
#        Branches checked out in any worktree are never removed.
# Date: January 2025
###############################################################################

echo Fetch updates from remote and prune tracking branches that no longer exist on the remote
git fetch --prune || exit 1

# The space separator keeps the worktree path last, so an empty one leaves
# nothing after the branch name.
branches_not_checked_out() {
  git for-each-ref refs/heads --format='%(refname:short) %(worktreepath)' | awk 'NF == 1'
}

echo Deleting local branches whose remote tracking branches are gone
branches_not_checked_out | while read -r branch; do
  if [ "$(git for-each-ref "refs/heads/$branch" --format='%(upstream:track)')" = "[gone]" ]; then
    git branch -D "$branch"
  fi
done

echo Deleting local branches whose pull requests have merged
default_branch=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD)
default_branch=${default_branch#origin/}
default_branch=${default_branch:-main}

if ! gh repo view --json name >/dev/null 2>&1; then
  echo "Skipped: gh is missing, not signed in, or this is not a GitHub repo."
else
  branches_not_checked_out | while read -r branch; do
    [ "$branch" = "$default_branch" ] && continue

    merged_heads=$(gh pr list --head "$branch" --state merged --json headRefOid --jq '.[].headRefOid' </dev/null)
    [ -z "$merged_heads" ] && continue

    all_commits_merged=false
    for merged_head in $merged_heads; do
      if git merge-base --is-ancestor "refs/heads/$branch" "$merged_head" 2>/dev/null; then
        all_commits_merged=true
      fi
    done

    if [ "$all_commits_merged" = true ]; then
      git branch -D "$branch"
    else
      echo "Kept $branch: its pull request merged, but it has local commits that are not in it."
    fi
  done
fi

echo
echo "Here's the remaining branches"
git branch --list
