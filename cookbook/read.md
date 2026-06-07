# Read Secrets Safely

## Context

Use this only when a script or tool needs a Bitwarden secret value. Do not paste the value into chat or logs.

## Input

- Bitwarden secret ID.
- The local process that needs the value.

## Steps

1. Validate auth with `bws project list --output json >/dev/null`.
2. Retrieve the secret into process memory:

   ```bash
   bws secret get <secret-id> --output json
   ```

3. Parse `.value` inside the consuming process.
4. Print only derived non-sensitive facts such as:
   - value present: true/false
   - length
   - expected shape, such as numeric chat ID or token prefix pattern
   - downstream API status and IDs

## JavaScript Pattern

```js
const { execFileSync } = require("node:child_process");
const raw = execFileSync("bws", ["secret", "get", secretId, "--output", "json"], {
  encoding: "utf8",
  stdio: ["ignore", "pipe", "pipe"],
});
const value = JSON.parse(raw).value;
```

## Output

Confirm the downstream operation succeeded without disclosing the secret.
