import assert from "node:assert/strict";
import test from "node:test";

test("intentional failure for CI timing data", () => {
  assert.fail("Intentional CI failure fixture");
});
