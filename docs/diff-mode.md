---
title: Diff Mode
description: Pack only files changed since HEAD with loom --diff.
---

`loom --diff` narrows the pack to files Git reports as changed since `HEAD`. Use it to give an assistant context for a review, debugging session, or refactor without sending the whole project.

```bash
loom --diff
```

The output file and format match a normal run; only the file set is smaller.

## How Git determines changed files

loompack asks Git rather than comparing files itself:

```bash
git diff --name-only --relative --diff-filter=d HEAD
```

| Change | Included in `loom --diff`? |
| --- | --- |
| Tracked file modified but not staged | Yes |
| Tracked file modified and staged | Yes |
| New file staged with `git add` | Yes |
| Untracked new file | **No** |
| Tracked file deleted | No |
| Clean tracked file | No |
| Committed change | No, until modified again |

`--relative` reports paths relative to the directory where you run `loom`. The changed set is intersected with the normal project walk, so `.gitignore` rules, built-in skips, binary detection, and `--include` / `--exclude` still apply.

## New files must be staged

Untracked files are not part of Git's diff against `HEAD`. Stage a new file before packing:

```bash
git add src/new-module.js
loom --diff
```

After committing, the file is clean relative to the new `HEAD` and drops out until it changes again.

## When there are no changes

`loom --diff` still succeeds and writes a file with an empty tree and zero files:

```text
Wrote context.md (0 files)
```

## Requirements and errors

Diff mode needs a Git repository with at least one commit. Otherwise loompack prints an error and exits with code 1 without writing a file.

**Not a Git repository:**

```text
loom: --diff needs a Git repository, but none was found here
```

**No commits yet:**

```text
loom: --diff needs at least one commit (HEAD does not exist yet)
```

## Example

Given tracked files `src/app.js`, `src/utils.js`, and `tests/app.test.js`, edit `src/app.js` and create an untracked `src/cache.js`:

```bash
loom -o full.md            # Wrote full.md (4 files)
loom --diff -o changes.md  # Wrote changes.md (1 files)

git add src/cache.js
loom --diff -o changes.md  # Wrote changes.md (2 files)
```

## Combining with other flags

```bash
loom --diff -o review.md
loom --diff --stats
loom --diff --include "src/**"
loom --diff --tree
```

`--stats` reports estimates for the changed files only.
