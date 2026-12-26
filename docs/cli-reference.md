---
title: CLI Reference
description: Commands, flags, aliases, argument rules, and exit codes for the loom CLI.
---

This page documents `loom` as implemented in `@kchaitanya/loompack` v0.3.8.

## Help output

```text
loom - turn a codebase into one LLM-ready Markdown file

Usage:
  loom [options]

Options:
  --diff                 Pack only files changed since HEAD
  --stats                Print the top 5 largest files by estimated tokens
  --tree                 Print the included file tree to stdout
  -o, --output <file>    Output path (default: context.md)
  --include <pattern>    Keep only matching paths (repeatable)
  --exclude <pattern>    Drop matching paths (repeatable)
  --no-redact            Disable secret redaction (use with care)
  -h, --help             Show this help
  -v, --version          Show the version
```

## Options

| Option | Type | Default | Repeatable | Description |
| --- | --- | --- | --- | --- |
| `--diff` | boolean | off | no | Pack only files changed since `HEAD`. Requires Git. |
| `--stats` | boolean | off | no | After writing the output, print the top 5 largest files by estimated tokens. |
| `--tree` | boolean | off | no | Print the included file tree to stdout. Still writes the output file. |
| `-o`, `--output <file>` | string | `context.md` | no | Output path, relative to the current directory. `-o` is an alias for `--output`. |
| `--include <pattern>` | string | none | yes | Keep only paths matching the pattern. |
| `--exclude <pattern>` | string | none | yes | Drop paths matching the pattern. |
| `--no-redact` | boolean | redaction on | no | Disable secret redaction. |
| `-h`, `--help` | boolean | off | no | Print the help text and exit. |
| `-v`, `--version` | boolean | off | no | Print the version number and exit. |

`-o`, `-h`, and `-v` are the only short aliases.

## Default behavior

Running `loom` with no options:

1. Walks the current directory, skipping default ignored folders, lockfiles, binary files, paths ignored by the root `.gitignore`, and the output file itself ([Choosing What Gets Packed](/docs/file-selection)).
2. Applies `--include`, then `--exclude`.
3. Redacts secrets in every file's contents.
4. Writes the Markdown output, `context.md` by default.
5. Prints `Wrote <output> (<n> files)`.

If stdout is an interactive terminal (TTY) and no arguments are given, `loom` opens the interactive menu. Otherwise it packs the project directly.

## Option details

### `--diff`

Packs only files Git reports as changed since `HEAD`: modified tracked files, staged changes, and staged new files. Deleted and untracked files are excluded. See [Diff Mode](/docs/diff-mode).

```bash
loom --diff
```

### `--stats`

Writes the output file, then prints an estimated token total and the five largest files. See [Token Estimates](/docs/token-estimates).

```bash
loom --stats
```

### `--tree`

Prints the directory tree of packed files to stdout in addition to writing the output file.

```bash
loom --tree
```

### Output

The output path is joined to the current working directory. The parent folder must already exist; loompack does not create directories. The resolved output file is excluded from its own pack.

```bash
loom -o review.md
loom --output docs/context.md
```

### `--include` and `--exclude`

Both flags are repeatable and accept gitignore-style patterns matched against paths relative to the current directory. A pattern without a slash matches at any depth.

- `--include` keeps only paths matching one of its patterns.
- `--exclude` then removes matching paths; exclusion always wins.

```bash
loom --include "src/**" --include "*.ts"
loom --exclude "**/*.test.js"
```

### `--no-redact`

Disables every built-in redaction rule. File contents are written exactly as they appear on disk.

```bash
loom --no-redact
```

### `--help` and `--version`

```bash
loom --help
loom --version
```

`--version` prints only the version string, for example `0.3.8`.

## Argument rules

- **No positional arguments.** `loom` accepts flags only. A bare word fails with `loom: unknown option: <arg>`.
- **Value flags need a value.** `-o`, `--output`, `--include`, and `--exclude` must be followed by a value, not another flag, or the command fails with `loom: <flag> requires a value`.
- **No `--` terminator.** `--` fails with `loom: unknown option: --`.
- **Flags can be combined in any order**, for example `loom --diff --stats -o review.md`.

## Interactive menu commands

These inputs are handled by the interactive menu, not the CLI:

| Input | Behavior |
| --- | --- |
| `exit`, `quit` | Close the menu |
| `clear` | Clear printed results |
| Tab | Fill the highlighted item's arguments into the prompt |
| Esc | Clear the prompt |

## Exit behavior

| Situation | Output | Exit code |
| --- | --- | --- |
| Success | `Wrote <output> (<n> files)` on stdout | `0` |
| `--help` | Help text on stdout | `0` |
| `--version` | Version number on stdout | `0` |
| Unknown option or missing value | `loom: <message>` and `Run 'loom --help' for usage.` on stderr | `1` |
| `--diff` outside a Git repository | `loom: --diff needs a Git repository, but none was found here` | `1` |
| `--diff` with no commits | `loom: --diff needs at least one commit (HEAD does not exist yet)` | `1` |
| Output folder does not exist | Node `ENOENT` error stack trace | `1` |

Usage errors and Git errors never write the output file.
