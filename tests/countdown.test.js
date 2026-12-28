import assert from "node:assert/strict";
import test from "node:test";
import { formatCountdown, getCountdownParts } from "../features/countdown-timer.js";

test("past dates report ended status", () => {
  const res = getCountdownParts("2020-01-01");
  assert.equal(res.ended, true);
  assert.equal(formatCountdown("2020-01-01"), "Live / Completed");
});
