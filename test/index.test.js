import assert from "node:assert/strict";
import test from "node:test";

import { createAnalyzerClient, summarizeFindings } from "../src/index.js";

test("summarizes wasted time by category", () => {
  const result = summarizeFindings([
    { category: "cold-install", wastedMinutes: 8 },
    { category: "cold-install", wastedMinutes: 7 },
    { category: "duplicate-tests", wastedMinutes: 12 },
  ]);

  assert.deepEqual(result, {
    "cold-install": { count: 2, wastedMinutes: 15 },
    "duplicate-tests": { count: 1, wastedMinutes: 12 },
  });
});

test("creates a configured analyzer client without making a request", () => {
  const client = createAnalyzerClient("https://example.test/api");

  assert.equal(client.defaults.baseURL, "https://example.test/api");
  assert.equal(client.defaults.timeout, 5_000);
});
