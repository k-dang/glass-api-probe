# #2 Probe: file kinds (`file-kinds`)

**State.** Open, `file-kinds` into `main`. One file of each kind:

- `pure-rename.txt` renamed to `pure-renamed.txt`, no content change.
- `rename-me.txt` deleted and `renamed.txt` added (GitHub does not pair them as a rename).
- `c.txt` deleted.
- `empty.txt` added, empty.
- `image.bin` added, 2048 bytes of binary.
- `large.txt` added, 25,000 lines (about 400 KB).

A PR-level comment with markdown (bold, code, a fenced block, a task item), two `COMMENTED` reviews, and inline comments: a suggestion on `renamed.txt` line 2 with a reply, one on deleted `c.txt` line 1, and a file-level comment on `image.bin`. No commit statuses or checks.

**How it was made.** Commits "file kinds probe" and "change renamed.txt" on top of `7e190ef` ("seed files for rename probes" on `main`). How the files and comments were generated is not recorded.

**What Glass reads.** Per the description: "Renamed, binary, empty, large, deleted files for Glass API probes." The fixture exposes each file status GitHub reports (`renamed`, `added`, `removed`), a binary file with no patch, a very large patch, and comments anchored to a renamed file, a deleted file and a whole file.
