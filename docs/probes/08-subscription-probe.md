# #8 Subscription probe (`subscription-probe`)

**State.** Closed, not merged, `subscription-probe` into `main`. Adds `.github/workflows/probe.yml` (a `pull_request` workflow whose `lint` job runs `exit 1`) and `subscription-probe.txt`. The head commit has one GitHub Actions check run, `lint`, completed with `failure`. One PR comment: "Closing: Glass Subscription probe done."

**How it was made.** One commit, "Probe Glass Subscriptions with a failing check", on top of `84d10eb`. Opened, the workflow failed, and the PR was closed, all on 2026-11-27. Earlier, `main` gained and lost `.github/workflows/push-probe.yml` (`d93bf9c`, `84d10eb`, 2026-11-21); how that relates to this probe is not recorded.

**What Glass reads.** The description says "Probe for Glass PR updates (k-dang/project-glass#483). Safe to close." The fixture exposes a real failing Actions check run, a PR comment, and a closed state, the events a Glass Subscription would report.
