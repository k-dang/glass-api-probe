# #3 Drafts probe (`drafts-change`)

**State.** Open, `drafts-change` into `drafts-base`, not `main`. `drafts-base` is `main` at `7e190ef` plus one commit adding `long.txt` (40 lines). The PR changes line 20 of `long.txt`, so the hunk sits in the middle with unchanged lines above and below. No reviews, comments, statuses or checks.

**How it was made.** Commit "Add long.txt" on `drafts-base`, then four commits on `drafts-change` (2026-10-14) that each rewrite line 20, ending at "line 20 changed four times". Why it took four commits is not recorded.

**What Glass reads.** Per the description: "For verifying Glass Drafts: long.txt has context to expand around its hunk." The fixture exposes a one-line hunk with collapsed context on both sides, against a non-default base branch.
