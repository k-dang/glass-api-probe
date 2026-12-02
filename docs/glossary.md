# Glossary

Words used in this repository's files, branch names and commit history. This repository, `k-dang/glass-api-probe`, is the sandbox that Glass uses for live GitHub API probes.

**Probe**
A run that exercises a GitHub API behaviour against this repository, so Glass can confirm how GitHub reports it. Commit messages mark probe work with `probe:` or `Probe`.

**Probe branch**
A branch that holds one probe's changes, such as `change`, `file-kinds`, `submit-probe` or `probe/checks-passing`.

**Probe pull request**
The pull request opened from a probe branch. Glass reads or acts on it; most are kept open.

**Fixture**
A branch, pull request or file kept in a known GitHub state for Glass to read, such as the `probe/checks-*` pull requests ("This PR is a fixture for the Glass PR list").

**Seed file**
A file on `main` that probes change, rename or delete on their own branches: `a.txt`, `b.txt`, `c.txt`, `pure-rename.txt` and `rename-me.txt`. Probes diff against them, so they stay unchanged on `main`.

**Rename probe**
A probe that renames seed files: `pure-rename.txt` is renamed with no content change, and `rename-me.txt` is renamed and edited. The `file-kinds` branch runs it.

**File kinds probe**
The probe on `file-kinds` that sets up each kind of file change GitHub reports: renamed, binary (`image.bin`), empty (`empty.txt`), large (`large.txt`) and deleted files.

**Base branch**
The branch a probe pull request merges into. Most use `main`; the drafts probe uses `drafts-base`, which adds `long.txt`.

**Drafts probe**
The probe on `drafts-change`, against `drafts-base`, that changes line 20 of `long.txt` so Glass Drafts have context to expand around the hunk.

**Submit probe**
The probe on `submit-probe` for verifying Glass's Submit a Review end to end, using `submit.txt`.

**Check-status probe**
The probes on `probe/checks-passing`, `probe/checks-failing` and `probe/checks-running`, each with a `glass-probe/checks` commit status deliberately set to success, failure or pending. The pending one has no workflow or runner behind it.

**Subscription probe**
The probe on `subscription-probe` that gives a pull request a failing Actions check so a Glass Subscription reports its updates.

**Push probe**
A workflow (`push-probe.yml`) that ran on every push, added to `main` and then removed in the next commit.
