---
title: Getting Started
description: Install loompack, run the CLI, and generate your first context.md.
---

loompack is a local-first CLI that packs a project into a single Markdown file, `context.md`. The file contains a directory tree and the contents of each selected file, ready to paste or attach to an AI assistant. Everything runs on your machine: no accounts, servers, or configuration files.

## Requirements

- **Node.js 18 or newer**
- **npm**, to install the package or run it through `npx`
- **Git**, only for `--diff` mode ([Diff Mode](/docs/diff-mode))

The project does not need a `package.json`, and does not need to be a Git repository unless you use `--diff`.

## Install globally

```bash
npm install -g @kchaitanya/loompack
```

The package is scoped; the unscoped name `loompack` is not published on npm. The install provides the `loom` command.

```bash
loom --version
```

## Run without installing

```bash
npx @kchaitanya/loompack
npx @kchaitanya/loompack --stats
```

`npx` accepts the same flags as `loom`.

## Generate your first context.md

Run `loom` from the project directory:

```bash
cd my-project
loom
```

- **Interactive terminal:** opens the interactive menu described below.
- **Non-interactive output** (scripts, CI, piped): packs the whole project directly.

Both paths write `context.md` to the current directory and print the packed file count:

```text
Wrote context.md (12 files)
```

## Interactive menu

Running `loom` with no arguments in a terminal opens an Ink-based interface with a banner, menu, and prompt:

```text
What do you want to do with this project?
▶ Pack the whole project
  Pack only changed files
  Show top 5 largest files
  Show the file tree
  Quit
```

| Input | Action |
| --- | --- |
| Up / Down arrows | Move the highlight between menu items |
| Enter | Run the highlighted item when the prompt is empty |
| Tab | Fill the highlighted item's arguments into the prompt |
| Esc | Clear the prompt |
| `exit` or `quit` | Leave the menu |
| `clear` | Clear the printed results above the menu |

Type flags at the `loom ❯` prompt (for example `--include "src/**"`), or type a full command such as `loom --stats`; a leading `loom` is stripped. Each action runs the real CLI in the current directory and prints a bordered result box. Output accumulates as the terminal scrolls.

| Menu item | Equivalent command |
| --- | --- |
| Pack the whole project | `loom` |
| Pack only changed files | `loom --diff` |
| Show top 5 largest files | `loom --stats` |
| Show the file tree | `loom --tree` |
| Quit | Exits the menu |

## Output location

`context.md` is written to the current working directory, not the repository root. Use `-o` or `--output` to choose another path relative to the current directory; its folder must already exist ([CLI Reference](/docs/cli-reference#output)).

```bash
loom -o review.md
```

## Output format

Every generated file contains a title, the directory tree, a file count, and one fenced section per file:

````markdown
# Project context

## Directory tree

```
├── src
│   ├── app.js
│   └── utils.js
├── package.json
```

## Files (3)

## `package.json`

```json
{
  "name": "my-project"
}
```

## `src/app.js`

```javascript
function startApp() {
  console.log("Application started");
}
```
````

Secrets matching loompack's built-in patterns are replaced with `[REDACTED]` before the file is written ([Secret Redaction](/docs/secret-redaction)).

## Next steps

- [CLI Reference](/docs/cli-reference) — flags, aliases, argument rules, exit codes
- [Choosing What Gets Packed](/docs/file-selection) — ignore rules, includes, excludes, binary detection
- [Token Estimates](/docs/token-estimates) — how `--stats` calculates its numbers
