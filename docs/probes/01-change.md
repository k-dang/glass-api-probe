# #1 Probe PR (`change`)

**State.** Open, `change` into `main`. Modifies one line each in `a.txt`, `b.txt` and `c.txt` and adds `reload.txt`. Three submitted reviews (all `COMMENTED`, two with bodies "Review summary" and "Comment-only review, no drafts"), one pending review, and inline comments on `a.txt` and `b.txt` line 2, including a reply. No commit statuses or checks.

**How it was made.** Commits on `change`: "Change files", "Change a again" (2026-10-10), "Probe Glass reload" (adds `reload.txt`), "Probe base after push", then "Probe: merge main into change", a merge of `main` at `7e190ef` (2026-10-12). Reviews and comments were added 2026-10-11 to 2026-10-13 by k-dang. The tooling that made them is not recorded.

**What Glass reads.** The description says only "Throwaway PR for confirming GitHub API behavior." The fixture exposes a plain multi-file diff, a merge commit in the head history, submitted and pending reviews, and inline review threads with replies.
