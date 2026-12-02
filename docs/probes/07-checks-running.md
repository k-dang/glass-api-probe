# #7 Probe: running checks (`probe/checks-running`)

**State.** Open, `probe/checks-running` into `main`. Adds `check-probe.txt`. The head commit `be31142` has one commit status, `glass-probe/checks`, set to `pending` (description "Synthetic running status for Glass UI testing"). The description says it is left pending on purpose, with no workflow or runner behind it. No reviews, comments or check runs.

**How it was made.** One commit, "Add running checks probe", and a status posted by k-dang on 2026-10-21, visible with `gh api repos/k-dang/glass-api-probe/commits/be31142/statuses`. The exact command used is not recorded.

**What Glass reads.** Per the description, it is a fixture for viewing the **running** check state in Glass, kept open. The fixture exposes a single `pending` status context on the head commit and a small diff.
