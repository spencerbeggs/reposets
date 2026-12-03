---
"reposets": patch
---

## Bug Fixes

* `sync` no longer guesses when GitHub's answer about a repository's visibility contradicts itself. A setting GitHub accepts only on a private repository, such as `allow_forking`, is now gated on an answer that says public or not public in both of the payload's fields; a payload that does not say is reported as `could not read repository visibility` instead of being read as public.

## Maintenance

* Runs on Effect 4.2.0 and the matching `@effected` kit release. Commands, flags, output and exit codes are unchanged.
