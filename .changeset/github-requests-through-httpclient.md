---
"reposets": patch
---

## Maintenance

* Runs on `@effected` kit 0.29.3. GitHub API requests from `sync`, `drift` and `doctor` now go through Effect's HTTP client instead of the global `fetch`. Commands, flags, output and exit codes are unchanged.
* Spans that the `@effected` kit emits now have names of the form `effected.<package>.<Module>.<operation>`, so the `in: …` trail under `REPOSETS_SPANS=all` shows the new names.
