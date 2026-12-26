---
title: Choosing What Gets Packed
description: Selection order, built-in skips, .gitignore handling, and include/exclude rules.
---

loompack selects files in a fixed order. Each step can only narrow the set; a later step cannot restore a file removed earlier.

## Selection pipeline

1. **Walk** the current directory: built-in skips, root `.gitignore`, binary detection, output-file exclusion.
2. **Diff filter** (`--diff`): keep only files Git reports as changed since `HEAD`.
3. **Include filter** (`--include`): keep only paths matching an include pattern.
4. **Exclude filter** (`--exclude`): remove paths matching an exclude pattern.

Files are packed in sorted path order.

## Built-in skips

**Directories**, matched by name at any depth:

```text
.git  node_modules  dist  build  coverage  .next  .cache  .venv  __pycache__
```

**Lockfiles**, matched by name at any depth:

```text
package-lock.json  yarn.lock  pnpm-lock.yaml  bun.lockb
composer.lock      Cargo.lock  Gemfile.lock
```

Other lockfiles, such as `poetry.lock` or `uv.lock`, are not skipped by default. Add them to `.gitignore` or use `--exclude`.

**Binary files:** the first 8,000 bytes of each file are checked for a NUL byte (`0x00`). Files containing one are skipped, which excludes images, archives, executables, PDFs, and UTF-16 text. Binary files cannot be included.

**Output file:** the path loompack is about to write is excluded from its own walk. Other generated files, such as an older `context.md` when using `-o review.md`, are packed unless ignored.

## How `.gitignore` is respected

The `.gitignore` in the directory where you run `loom` is applied with Git's pattern syntax (via the [`ignore`](https://www.npmjs.com/package/ignore) package), whether or not the directory is a Git repository.

Two details:

- **Only the root `.gitignore` is read.** Nested `.gitignore` files, `.git/info/exclude`, and global Git excludes are not.
- **`.gitignore` itself is packed.** Exclude it if you do not want it in `context.md`.

## Include patterns (`--include`)

`--include` keeps only walked files matching at least one pattern. Repeat the flag to build a union.

| Pattern | Matches |
| --- | --- |
| `src/**` | Every file under `src/` |
| `*.md` | Markdown files at any depth |
| `src` | The `src` directory and everything inside it |
| `src/*.js` | JavaScript files directly inside `src/` |
| `docs/**/*.md` | Markdown files under `docs/` at any depth |

Includes only narrow the walked set; files already removed by `.gitignore` or built-in skips stay excluded.

## Exclude patterns (`--exclude`)

`--exclude` removes matching paths whether or not they matched an include pattern.

| Pattern | Removes |
| --- | --- |
| `**/*.test.js` | Test files at any depth |
| `tests` or `tests/` | The `tests` directory and its contents |
| `*.snap` | Snapshot files anywhere |
| `src/legacy/**` | Everything under `src/legacy` |

## Examples

```bash
# Source only, without tests
loom --include "src/**" --exclude "**/*.test.*" -o frontend.md

# Everything except generated migrations
loom --exclude "migrations/**"

# Two file types, anywhere in the project
loom --include "*.ts" --include "*.tsx"

# Check the selection before sharing (still writes the output file)
loom --tree --include "src/**"
```

For pattern syntax, see the [`ignore` package documentation](https://github.com/kaelzhang/node-ignore#readme).
