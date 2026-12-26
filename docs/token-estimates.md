---
title: Token Estimates
description: How loompack estimates token usage and how to read loom --stats.
---

`loom --stats` prints an approximate token count for the packed files. It uses a fast heuristic instead of a tokenizer and makes no network calls.

## How the estimate is calculated

```text
tokens = ceil(characters / 4)
```

- 480 characters → 120 tokens
- 6 characters → 2 tokens (`ceil(1.5)`)
- An empty file → 0 tokens

`characters` is the JavaScript string length of the file's text as written to the output. Redaction runs first, so a redacted value counts as `[REDACTED]`. The total is the sum of per-file estimates; the directory tree, headings, and code fences are not counted.

## Running `loom --stats`

```bash
loom --stats
```

`--stats` still writes the output file, then prints:

```text
Wrote context.md (6 files)
Estimated tokens (approximate, ~4 chars/token): 37 across 6 files

Top 5 largest files:
  15  .env
   6  package.json
   5  src/app.js
   5  src/utils.js
   4  .gitignore
```

- The list shows up to five files with the largest estimated counts, in descending order.
- When no files are packed, the output reads `0 across 0 files` and `Top 0 largest files:`.

`--stats` combines with other flags:

```bash
loom --diff --stats          # changed files only
loom --stats -o review.md    # stats for a custom output file
loom --stats --tree          # print the tree and the stats
```

## Why it is only an estimate

Real token counts depend on the tokenizer and model, the kind of content (minified code, prose, JSON, non-ASCII text), and whitespace or punctuation. Four characters per token is a common average for English prose and source code, but an actual tokenizer may return noticeably more or fewer tokens. Use the estimate to find large files and compare relative size, not as an exact count.

## Trimming context

The ranked list is the most useful output: if a pack is too large for a context window, exclude the biggest files first.

```bash
loom --exclude "src/data/**" --stats
loom --include "src/**" --stats
```

Re-run with `--stats` after changing filters to see the effect. For selection rules, see [Choosing What Gets Packed](/docs/file-selection).
