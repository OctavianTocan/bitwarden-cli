#!/usr/bin/env node
import { execFileSync } from "node:child_process";

function usage() {
  console.error("usage: bws-safe-check.mjs [--secret-id <id>] [--key <key>]");
}

function parseArgs(argv) {
  const args = { secretIds: [], keys: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--secret-id" && argv[i + 1]) {
      args.secretIds.push(argv[++i]);
    } else if (arg === "--key" && argv[i + 1]) {
      args.keys.push(argv[++i]);
    } else {
      usage();
      process.exit(2);
    }
  }
  return args;
}

function runBws(args) {
  return execFileSync("bws", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function jsonBws(args) {
  return JSON.parse(runBws([...args, "--output", "json"]));
}

function secretValue(secretId) {
  const parsed = jsonBws(["secret", "get", secretId]);
  return Array.isArray(parsed) ? parsed[0]?.value : parsed.value;
}

function classifyValue(value) {
  if (typeof value !== "string") return { present: false };
  return {
    present: value.length > 0,
    length: value.length,
    looksNumeric: /^-?\d+$/.test(value),
    looksTelegramBotToken: /^\d+:[A-Za-z0-9_-]+$/.test(value),
    looksUuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value),
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const result = {
    bwsAvailable: false,
    tokenAvailable: Boolean(process.env.BWS_ACCESS_TOKEN),
    version: null,
    authOk: false,
    matchedKeys: [],
    checkedSecrets: [],
  };

  result.version = runBws(["--version"]).trim();
  result.bwsAvailable = true;
  jsonBws(["project", "list"]);
  result.authOk = true;

  if (args.keys.length > 0) {
    const secrets = jsonBws(["secret", "list"]);
    result.matchedKeys = secrets
      .filter((secret) => args.keys.includes(secret.key))
      .map((secret) => ({ key: secret.key, id: secret.id, projectId: secret.projectId }));
  }

  for (const id of args.secretIds) {
    result.checkedSecrets.push({ id, value: classifyValue(secretValue(id)) });
  }

  console.log(JSON.stringify(result, null, 2));
}

try {
  main();
} catch (error) {
  console.error(`[bitwarden-cli] ${error.message}`);
  process.exit(1);
}
