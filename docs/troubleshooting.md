---
title: Troubleshooting
description: Fixes for command-not-found, permission, Git, argument, and output errors.
---

## `loom` is not recognized

Your shell cannot find the command:

```text
zsh: command not found: loom
bash: loom: command not found
```

```text
'loom' is not recognized as an internal or external command,
operable program or batch file.
```

```text
loom : The term 'loom' is not recognized as the name of a cmdlet, function,
script file, or operable program.
```

This means npm's global binary directory is not on your `PATH`, not that installation failed.

### macOS and Linux

```bash
npm config get prefix
export PATH="$(npm config get prefix)/bin:$PATH"
```

Add the `export` line to `~/.zshrc` or `~/.bashrc`, restart the terminal, and verify with `which loom` and `loom --version`.

### Windows

Global npm commands install to `%APPDATA%\npm`. Add that folder to your user `Path` variable and open a new terminal.

If PowerShell blocks the `.ps1` shim:

```text
loom.ps1 cannot be loaded because running scripts is disabled on this system.
```

Run the Command Prompt shim instead (`loom.cmd --version`), or allow local scripts for your user:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Permission errors during global install

If `npm install -g` fails with `EACCES`, avoid `sudo` and use a user-level prefix:

```bash
npm config set prefix ~/.npm-global
export PATH="$HOME/.npm-global/bin:$PATH"
npm install -g @kchaitanya/loompack
```

## npm reports 404 for `loompack`

The package is scoped. Use the full name:

```bash
npm install -g @kchaitanya/loompack
```

Some early README revisions used the unscoped name, which is not published.

## `--diff` errors

`--diff` needs a Git repository with at least one commit ([Diff Mode](/docs/diff-mode)).

```text
loom: --diff needs a Git repository, but none was found here
loom: --diff needs at least one commit (HEAD does not exist yet)
```

Run `git init` and create a commit, or run `loom` without `--diff`. If a new file is missing from the pack, stage it with `git add` first.

## Argument errors

**Unknown option**

```text
loom: unknown option: --diff2
Run 'loom --help' for usage.
```

`loom` accepts no positional arguments and no `--` terminator; `loom src` and `loom --` produce the same error. Check flag spelling against the [CLI Reference](/docs/cli-reference).

**Missing value**

```text
loom: --include requires a value
Run 'loom --help' for usage.
```

`-o`, `--output`, `--include`, and `--exclude` must be followed by a value, not another flag.

## Output file errors

**Folder does not exist**

```text
Error: ENOENT: no such file or directory, open '/path/to/project/nested/out.md'
```

loompack does not create folders. Create the directory first:

```bash
mkdir -p docs
loom -o docs/context.md
```

**Expected files are missing**

Run `loom --tree` to see which files were selected (it still writes the output file). Common causes:

- The file matches the root `.gitignore`. Nested `.gitignore` files and global Git excludes are not read.
- The file is binary (contains a NUL byte in its first 8,000 bytes).
- The file is a lockfile or lives in a default skipped directory such as `node_modules` or `dist`.
- `--include` patterns are too narrow, or `--exclude` removed the file.
- `--diff` is active and the file is untouched, deleted, or untracked.

See [Choosing What Gets Packed](/docs/file-selection).

**Unexpected files are included**

- A previously generated Markdown file is packed like any other file. Add generated files to `.gitignore` or exclude them.
- The `.gitignore` file itself is packed unless ignored.
- `*.log` matches at any depth; `src/*.js` matches only directly inside `src/`.

## Redaction questions

**A secret was not replaced**

Only the built-in formats are detected; other prefixes, values under 8 characters, encoded secrets, and custom formats are not. See [Secret Redaction](/docs/secret-redaction) for the exact rules.

**Something that is not a secret was replaced**

Generic names such as `token`, `secret`, `key`, and `password` followed by `:` or `=` are treated as assignments. Keep redaction on and restore the value in your prompt, use `--no-redact`, or pack a narrower set of files with `--include`.

## Interactive menu

**The menu did not open**

The menu opens only when `loom` runs with no arguments and stdout is a terminal. In scripts, CI, piped output, and some IDE task runners, `loom` packs directly. Pass an explicit flag such as `loom --tree` for predictable non-interactive output.

**Leaving the menu**

Type `exit` or `quit`, or select **Quit** and press Enter. Type `clear` to remove printed results.

## Reinstalling or upgrading

```bash
npm install -g @kchaitanya/loompack@latest
loom --version
```

If an install was interrupted, clear the cache and retry:

```bash
npm cache clean --force
npm install -g @kchaitanya/loompack
```

## Still stuck?

Open an issue on the [loompack repository](https://github.com/ByteReaper001/loompack/issues) with your operating system, `node -v`, `loom --version`, the command you ran, and the full error. Remove real credentials first.
