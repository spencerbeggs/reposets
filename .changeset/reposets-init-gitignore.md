---
"reposets": patch
---

## Bug Fixes

* `reposets init` adds `reposets.credentials.toml` to `.gitignore` under a file lock, so a second run or another tool editing the file at the same moment can no longer lose either edit
* `reposets init` no longer replaces an existing `.gitignore` it cannot read with a single line; it reports `Could not write` and exits `1` instead
