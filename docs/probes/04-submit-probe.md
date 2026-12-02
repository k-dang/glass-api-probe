# #4 Submit probe (`submit-probe`)

**State.** Open, `submit-probe` into `main`. Adds `submit.txt` (6 lines). Three `COMMENTED` reviews by k-dang: "Live probe: comment with two Drafts.", "Live probe: summary only." and "Live probe: with a Flagged draft." No inline review comments are returned by the API. The head commit has a commit status `glass-live-status-probe`, first `pending` then `success` (2026-11-21, description "Live status probe").

**How it was made.** Commits "Submit probe: add submit.txt" and "Submit probe: change line 2". The reviews and the status were posted by k-dang on 2026-11-21 or earlier; the tool that posted them (Glass or otherwise) is not recorded.

**What Glass reads.** Per the description: "Throwaway PR for verifying Glass's Submit a Review end to end." The fixture exposes reviews submitted with and without a summary, and a status that changed from pending to success on the head commit.
