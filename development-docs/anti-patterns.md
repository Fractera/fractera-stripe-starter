# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|

- **Restoring a spoil with `git checkout -- <file>` on an uncommitted change** (step 4, 2026-11-28): it restores the last commit, so the work under test is lost with the spoil. Spoil and restore with the reverse `sed`, or `git stash` the work first — never a backup outside this folder.
