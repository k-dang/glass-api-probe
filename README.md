# glass-api-probe

A sandbox repository that [Glass](https://github.com/k-dang/project-glass) uses for live GitHub API probes. Its branches and pull requests are fixtures: each one sets up a GitHub state that Glass reads or acts on.

## Probes

| PR | Branch | Used for |
| --- | --- | --- |
| #1 | `change` | Confirming general GitHub API behaviour: edits to the seed files plus a new file. |
| #2 | `file-kinds` | File kinds in a diff: renamed, binary, empty, large and deleted files. |
| #3 | `drafts-change` (base `drafts-base`) | Glass Drafts: `long.txt` has context to expand around its hunk. |
| #4 | `submit-probe` | Submitting a review end to end. |
| #5 | `probe/checks-passing` | The **passing** check state (synthetic `glass-probe/checks` status set to success). |
| #6 | `probe/checks-failing` | The **failing** check state (status set to failure). |
| #7 | `probe/checks-running` | The **running** check state (status left pending; nothing runs). |
| #8 | `subscription-probe` | PR updates for Subscriptions. Closed. |

The files on `main` (`a.txt`, `b.txt`, `c.txt`, `pure-rename.txt`, `rename-me.txt`) are seed files the probes change, rename or delete.

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a probe.
