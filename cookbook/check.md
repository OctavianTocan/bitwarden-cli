# Check Bitwarden CLI Setup

## Context

Use this when validating that `bws` is installed, authenticated, and able to see expected projects or secrets.

## Input

- Optional secret IDs to validate.
- Optional expected secret keys to find by metadata.

## Steps

1. Confirm the access token exists without printing it:

   ```bash
   test -n "$BWS_ACCESS_TOKEN" && echo "BWS_ACCESS_TOKEN is available"
   ```

2. Confirm the CLI exists:

   ```bash
   command -v bws
   bws --version
   ```

3. Confirm authentication:

   ```bash
   bws project list --output json >/dev/null
   ```

4. List secret metadata only:

   ```bash
   bws secret list --output json | jq -r '.[] | [.key, .id, .projectId] | @tsv'
   ```

5. Validate specific secret IDs without printing values:

   ```bash
   node scripts/bws-safe-check.mjs --secret-id <secret-id>
   ```

6. If any command fails because of DNS/network restrictions, rerun the same check with the narrow approval needed to contact Bitwarden.

## Output

Report only the CLI version, auth status, matched keys/IDs, and value shape checks. Do not report secret values.
