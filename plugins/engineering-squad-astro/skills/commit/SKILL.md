---
name: commit
description: "Create local commits and report actual author, message and hash."
---

Inspect git status and staged/unstaged diff. Stage intended files only; exclude secrets, environment files, local settings, logs, screenshots, caches and dependencies. Run checks, disclose failures. Use configured Git identity; if missing do not fabricate. Commit with meaningful message, never --no-verify. Report git show --stat and git log -1 --format=fuller: hash, author, committer, message, files and check results. Never push.
