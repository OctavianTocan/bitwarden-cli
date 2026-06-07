# Bitwarden CLI

> A Codex skill/plugin for using Bitwarden Secrets Manager CLI safely.

## What It Does

This repo is both a standalone `npx skills`-installable skill and a local Codex plugin. It teaches agents how to use `bws` for Bitwarden Secrets Manager tasks without leaking secret values.

The skill covers setup checks, secret metadata lookup, safe in-process reads, and trusted `bws run` workflows.

## Structure

```text
bitwarden-cli/
├── SKILL.md
├── .codex-plugin/plugin.json
├── cookbook/
│   ├── check.md
│   ├── read.md
│   └── run.md
├── scripts/
│   └── bws-safe-check.mjs
└── skills/
    └── bitwarden-cli/
        └── SKILL.md
```

## Install

Standalone skill:

```bash
npx skills add OctavianTocan/bitwarden-cli
```

Codex plugin from the local marketplace:

```bash
codex plugin add bitwarden-cli@plugins-cli
```

## Usage

Check CLI/auth without printing secrets:

```bash
node scripts/bws-safe-check.mjs
```

Check specific secret IDs by shape only:

```bash
node scripts/bws-safe-check.mjs --secret-id <secret-id>
```

Find secret metadata by key:

```bash
node scripts/bws-safe-check.mjs --key TELEGRAM_BOT_TOKEN_SECRET_ID
```

## Safety Notes

- Never print `BWS_ACCESS_TOKEN`.
- Never print secret values.
- Prefer `bws secret list --output json` for key/id metadata.
- Use `bws secret get` only inside a process that consumes the value.
- Use `bws run` only with trusted commands.

## References

- Bitwarden Secrets Manager CLI docs: <https://bitwarden.com/help/secrets-manager-cli/>
