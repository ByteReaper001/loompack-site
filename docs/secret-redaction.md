---
title: Secret Redaction
description: The credential patterns loompack detects, how [REDACTED] appears in context.md, and when to use --no-redact.
---

Secret redaction is on by default. File contents pass through a fixed set of pattern rules before writing, and matches are replaced with the literal text `[REDACTED]`. File names, the directory tree, and Markdown structure are unchanged.

## What gets redacted

| Rule | Detects | Replacement |
| --- | --- | --- |
| Private key blocks | `-----BEGIN ... PRIVATE KEY-----` blocks with a matching `-----END ...-----`: RSA, EC, DSA, OPENSSH, PGP, plain `PRIVATE KEY`, or PGP `PRIVATE KEY BLOCK` | Whole block |
| AWS access key IDs | `AKIA` or `ASIA` followed by 16 uppercase letters or digits | Entire key ID |
| GitHub tokens | `ghp_`, `gho_`, `ghu_`, `ghs_`, or `ghr_` followed by 36+ letters or digits | Entire token |
| Slack tokens | `xoxb-`, `xoxa-`, `xoxp-`, `xoxr-`, or `xoxs-` followed by 10+ letters, digits, or hyphens | Entire token |
| Google API keys | `AIza` followed by 35 characters from `A–Z`, `a–z`, `0–9`, `_`, `-` | Entire key |
| Stripe live keys | `sk_live_` or `rk_live_` followed by 16+ letters or digits | Entire key |
| Assigned secrets | Key names containing `api_key`, `api-key`, `apikey`, `secret`, `token`, `password`, `passwd`, `pwd`, `auth_token`, `auth-token`, `access_key`, or `access-key` (case-insensitive), followed by `:` or `=`, optionally quoted, with a value of 8+ characters | Value only |

## Rules in detail

**Private key blocks** are replaced only when the `BEGIN` and `END` lines match and appear in the same file. The entire block becomes one `[REDACTED]`.

**Service tokens** replace the whole credential:

```text
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
```

becomes:

```text
aws_access_key_id = [REDACTED]
```

The Stripe rule matches **live** keys only. A `sk_test_` key is matched only if it is assigned to a key name covered by the assigned-secrets rule, such as `STRIPE_SECRET_KEY` or `API_KEY`.

**Assigned secrets** replace only the value, leaving the name, operator, and quotes intact:

```text
API_KEY=sk_test_51ExampleExampleExample
password = "hunter2hunter2"
```

becomes:

```text
API_KEY=[REDACTED]
password = "[REDACTED]"
```

- Key names match as substrings, so `DB_PASSWORD`, `GITHUB_TOKEN`, and `my_secret` are covered.
- Separators are `:` or `=`, with optional whitespace.
- Quotes around the value are optional and preserved. Unquoted values end at whitespace, a quote, a comma, or a semicolon.
- Values shorter than 8 characters, such as `password=abc123`, are left unchanged.
- The rule is heuristic and can match non-secret code, such as a variable named `token` assigned a long identifier.

Redacted values appear as `[REDACTED]` inside the file's code block:

````markdown
## `.env`

```
API_KEY=[REDACTED]
DB_PASSWORD=[REDACTED]
```
````

loompack does not print a redaction count; the only console output during packing is the `Wrote ...` line (plus stats or tree output if requested).

## Disabling redaction

```bash
loom --no-redact
```

`--no-redact` turns off every rule for the whole run and writes file contents exactly as they appear on disk. Individual rules cannot be disabled. If a false positive is the concern, prefer a narrower option:

- Exclude the file with `--exclude` or `.gitignore`.
- Pack only the needed files with `--include`.
- Keep redaction on and restore the few values you need in your prompt.

## Limitations

Redaction is pattern-based, not a guarantee. Treat it as a safety net, not a sanitizer.

- **Unrecognized formats pass through.** Custom formats, encoded or encrypted values, unrecognized multi-line blocks, connection strings with embedded passwords, and non-credential private data are not handled.
- **Prefixes and lengths matter.** A service rule applies only to its exact recognized prefix and minimum length; other tokens depend on the assigned-secrets rule.
- **Short values are skipped.** Assigned values under 8 characters are not redacted.
- **File names and binary files are not scanned.** Only text file contents are checked.
- **False positives are possible.** Values under generic names such as `token` or `secret` may be replaced even when they are not credentials.

Always review `context.md` before sharing it. To report a missed pattern, open an issue with a sanitized example ([Contributing](/docs/contributing)).
