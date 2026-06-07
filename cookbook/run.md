# Run Commands With Bitwarden Secrets

## Context

Use `bws run` when a trusted command should receive secret-backed environment variables.

## Input

- Project ID or secret selectors.
- Trusted command to execute.

## Steps

1. Verify the command is trusted and cannot echo env vars accidentally.
2. Prefer narrowing the project:

   ```bash
   bws run --project-id <project-id> -- <trusted-command>
   ```

3. Use shell mode only when shell expansion is actually required:

   ```bash
   bws run --shell bash -- <trusted-command>
   ```

4. Use `--no-inherit-env` for commands that should receive only Bitwarden-provided environment plus required minimal vars.
5. Use `--output env` only to inspect generated env syntax, and remember that non-POSIX key names may be commented out by `bws`.

## Safety Rules

- Do not use `bws run` with arbitrary downloaded scripts.
- Do not run `env`, `set`, `printenv`, shell traces, or debug modes when secrets are injected.
- If output may include secrets, redirect or suppress it and report only status.
