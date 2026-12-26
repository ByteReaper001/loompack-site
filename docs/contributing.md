---
title: Contributing
description: Set up the loompack repository, run tests, and work on the CLI locally.
---

- Repository: [github.com/ByteReaper001/loompack](https://github.com/ByteReaper001/loompack)
- Issues: [github.com/ByteReaper001/loompack/issues](https://github.com/ByteReaper001/loompack/issues)

## Setup

Requires Node.js 18+, npm, and Git.

```bash
git clone https://github.com/ByteReaper001/loompack.git
cd loompack
npm install
```

Runtime dependencies are `ignore`, `ink`, and `react`.

## Project layout

```text
loompack/
├── bin/loom.js          # executable entry point; calls run()
├── src/
│   ├── cli.js           # argument parsing, help text, dispatch
│   ├── walk.js          # project walk, .gitignore, skips, binary check
│   ├── filters.js       # --include and --exclude filtering
│   ├── redact.js        # secret redaction rules
│   ├── render.js        # directory tree and context.md generation
│   ├── stats.js         # --stats output formatting
│   ├── tokens.js        # token estimation
│   ├── git.js           # changed files for --diff
│   └── ui/              # Ink interactive menu (app, banner, commands, theme)
├── test/
│   ├── cli.test.js
│   ├── redact.test.js
│   └── walk.test.js
└── package.json
```

## Tests

```bash
npm test
```

This runs `node --test` and covers argument parsing, redaction rules, and project walking.

## Run the CLI locally

```bash
node bin/loom.js --help
node bin/loom.js --version
```

To pack another project, call the entry point by path:

```bash
cd /path/to/some-project
node /path/to/loompack/bin/loom.js --tree
```

The interactive menu requires a real terminal. To expose the checkout as `loom`:

```bash
npm link
loom --version
npm unlink -g @kchaitanya/loompack
```

## Development notes

- **Plain ES modules.** Source files are `.js` with `"type": "module"`; there is no build or lint step.
- **No network access at runtime.** New features must not add telemetry, accounts, or external services.
- **Arguments** are parsed in `src/cli.js` (`VALUE_FLAGS`, `BOOLEAN_FLAGS`, `parseArgs`, help text) with tests in `test/cli.test.js`.
- **Redaction rules** live in `src/redact.js`; each has a name, pattern, and optional capture group. Add tests with clearly fake values.
- **Selection order matters:** walk and ignore rules, then `--include`, then `--exclude`. Cover changes in `test/walk.test.js` and update [Choosing What Gets Packed](/docs/file-selection).
- **Keep docs in sync.** Update the matching page under `docs/` and the README when flags, defaults, errors, or output change.

## Reporting bugs

Include your operating system, `node -v`, `loom --version`, the exact command, expected and actual behavior, and any output with credentials removed. For a missed secret pattern, include a sanitized example.

## Pull requests

1. Fork the repository and create a branch.
2. Make the change and add or update tests.
3. Run `npm test`.
4. Describe what changed and why, including verified command output for CLI changes.

Keep changes focused: a fix to argument parsing should not also restyle the interactive menu.
