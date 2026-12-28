import assert from "node:assert/strict";
import test from "node:test";
import { toCSV } from "../features/csv-export.js";

test("toCSV properly quotes commas and embedded quotes", () => {
  const out = toCSV(["Name", "Note"], [['A, "B"', "CSE"]]);
  assert.equal(out, '"Name","Note"\r\n"A, ""B""","CSE"');
});
