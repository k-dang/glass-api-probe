# #6 Probe: failing checks (`probe/checks-failing`)

**State.** Open, `probe/checks-failing` into `main`. Adds `check-probe.txt`. The head commit `9fb09b5` has one commit status, `glass-probe/checks`, set to `failure` (description "Synthetic failing status for Glass UI testing"). No reviews, comments or check runs.

**How it was made.** One commit, "Add failing checks probe", and a status posted by k-dang on 2026-10-21, visible with `gh api repos/k-dang/glass-api-probe/commits/9fb09b5/statuses`. The exact command used is not recorded.

**What Glass reads.** Per the description, it is a fixture for viewing the **failing** check state in Glass, kept open. The fixture exposes a single `failure` status context on the head commit and a small diff.
