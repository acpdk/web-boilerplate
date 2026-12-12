import assert from "node:assert/strict";
import { test } from "node:test";
import { checkReleaseEnv } from "./release-env.ts";

const staging = {
  SITE_ORIGIN: "https://staging-www.example.com",
  APP_ORIGIN: "https://app.example.com",
  SITE_INDEXABLE: "false",
};
const production = {
  SITE_ORIGIN: "https://www.example.com",
  APP_ORIGIN: "https://app.example.com",
  SITE_INDEXABLE: "true",
};

test("a configured staging or production release is published", () => {
  assert.deepEqual(checkReleaseEnv(staging, false), { publish: true, errors: [] });
  assert.deepEqual(checkReleaseEnv({ ...staging, SITE_INDEXABLE: "" }, false), { publish: true, errors: [] });
  assert.deepEqual(checkReleaseEnv(production, true), { publish: true, errors: [] });
});

test("an unconfigured staging release is skipped without failing", () => {
  // GitHub expands a variable that is not set to an empty string.
  const empty = { SITE_ORIGIN: "", APP_ORIGIN: "", SITE_INDEXABLE: "" };
  assert.deepEqual(checkReleaseEnv(empty, false), { publish: false, errors: [] });
  assert.deepEqual(checkReleaseEnv({}, false), { publish: false, errors: [] });
});

test("an unconfigured production release fails", () => {
  assert.deepEqual(checkReleaseEnv({}, true).errors, [
    "SITE_ORIGIN is not set",
    "APP_ORIGIN is not set",
    'SITE_INDEXABLE must be "true" in production: ""',
  ]);
});

test("a half-configured staging release fails instead of building with localhost origins", () => {
  const result = checkReleaseEnv(
    { SITE_ORIGIN: "https://staging-www.example.com", APP_ORIGIN: "", SITE_INDEXABLE: "" },
    false,
  );
  assert.deepEqual(result, { publish: false, errors: ["APP_ORIGIN is not set"] });
});

test("malformed values are reported", () => {
  const result = checkReleaseEnv(
    { SITE_ORIGIN: "www.example.com", APP_ORIGIN: "http://app.example.com", SITE_INDEXABLE: "yes" },
    false,
  );
  assert.deepEqual(result.errors, [
    'SITE_ORIGIN is not a URL: "www.example.com"',
    'APP_ORIGIN must be an https origin with no path, such as https://www.example.com: "http://app.example.com"',
    'SITE_INDEXABLE must be "true" or "false": "yes"',
  ]);
  assert.equal(checkReleaseEnv({ ...staging, SITE_ORIGIN: "https://www.example.com/en/" }, false).errors.length, 1);
  assert.deepEqual(checkReleaseEnv({ ...staging, SITE_ORIGIN: "https://staging-www.example.com/" }, false).errors, []);
});

test("origins are compared as URLs, not as strings", () => {
  const upper = { ...staging, SITE_ORIGIN: "https://WWW.example.com:443" };
  assert.deepEqual(checkReleaseEnv(upper, false).errors, []);
  const query = { ...staging, APP_ORIGIN: "https://app.example.com/?a=1" };
  assert.equal(checkReleaseEnv(query, false).errors.length, 1);
});
