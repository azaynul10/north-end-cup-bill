const test = require("node:test");
const assert = require("node:assert/strict");
const bill = require("./bill");

test("no guests", () => assert.equal(bill(0), 0));
test("20 free cups", () => assert.equal(bill(20), 0));
test("guest 21 pays for 1 extra cup", () => assert.equal(bill(21), 250));
test("32 guests pay for 12 extra cups", () => assert.equal(bill(32), 3000));
test("rejects negative count", () => assert.throws(() => bill(-1), RangeError));
test("rejects fractional count", () => assert.throws(() => bill(20.5), RangeError));
test("rejects blank or non-numeric input", () => {
  assert.throws(() => bill(""), RangeError);
  assert.throws(() => bill(NaN), RangeError);
});
