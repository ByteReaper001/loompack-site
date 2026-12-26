---
title: Changelog
description: Version history of loompack, compiled from npm releases and repository commits.
---

Compiled from the published npm releases of `@kchaitanya/loompack` and the [repository](https://github.com/ByteReaper001/loompack) Git history. Dates are npm publish dates in UTC. Version `0.3.1` was committed but never published, and `0.0.0-stage` was a placeholder published before `0.3.0`.

## [0.3.8] — 2026-12-26

- Documentation: README revised for clarity. No CLI changes from 0.3.7.

## [0.3.7] — 2026-12-26

- Documentation: README usage instructions revised. No CLI changes from 0.3.6.

## [0.3.6] — 2026-12-26

- Interactive results print once into the terminal history using Ink's `Static` component, with full output and a `▸` label, replacing the 12-line cap from 0.3.5.
- The banner prints once per session, and results from multiple commands accumulate.
- `clear` now clears printed result history.
- Child process buffer for menu actions raised to 50 MB.

## [0.3.5] — 2026-12-26

- The command list is always shown in the interactive menu, regardless of terminal height.
- Long result output capped at 12 lines (removed in 0.3.6).

## [0.3.4] — 2026-12-26

- New banner logo and color theme: violet logo, green title, rose `PACK` lettering, pink tagline.
- Gradient text simplified to single colors.

## [0.3.3] — 2026-12-26

- Added the `MemoBanner` export from the banner module, fixing the interactive menu import in 0.3.2.
- Banner component wrapped in `React.memo`.

## [0.3.2] — 2026-12-25

- Interactive menu layout adjusted: reduced vertical padding and a memoized banner import.

## [0.3.0] — 2026-12-25

- Initial public npm release.
- Project walk with root `.gitignore` support, default skipped directories, lockfile skips, and binary detection.
- `--include` and `--exclude` filters.
- `context.md` generation with directory tree and fenced, language-tagged file blocks.
- Secret redaction for private keys, AWS, GitHub, Slack, Google, and Stripe live keys, and assigned secrets; `--no-redact` to disable.
- Token estimates (`~4 chars/token`) with `--stats` for the total and five largest files.
- `--diff` mode for files changed since `HEAD`.
- `--tree`, `-o/--output`, `-h/--help`, `-v/--version`.
- Ink interactive menu with banner, keyboard navigation, and typed commands.
- Automated tests for argument parsing, redaction, and file walking.
- Project renamed to loompack ahead of the release.
