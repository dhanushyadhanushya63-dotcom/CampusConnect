import assert from "node:assert/strict";
import test from "node:test";

function escapeHTML(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function initialsOf(name) {
  return String(name || "CC").trim().split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

test("escapeHTML neutralizes script tags", () => {
  assert.equal(escapeHTML('<script>x</script>'), "&lt;script&gt;x&lt;/script&gt;");
});

test("initialsOf returns two uppercase letters", () => {
  assert.equal(initialsOf("Dhanush Kumar"), "DK");
  assert.equal(initialsOf("Meenakshi"), "M");
});
