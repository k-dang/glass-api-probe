# #5 Probe: passing checks (`probe/checks-passing`)

**State.** Open, `probe/checks-passing` into `main`. Adds `check-probe.txt`. The head commit `12e5249` has one commit status, `glass-probe/checks`, set to `success` (description "Synthetic passing status for Glass UI testing"). No reviews, comments or check runs.

**How it was made.** One commit, "Add passing checks probe", and a status posted by k-dang on 2026-10-21, visible with `gh api repos/k-dang/glass-api-probe/commits/12e5249/statuses`. The exact command used is not recorded.

**What Glass reads.** Per the description, it is a fixture for viewing the **passing** check state in Glass, kept open. The fixture exposes a single `success` status context on the head commit and a small diff.
