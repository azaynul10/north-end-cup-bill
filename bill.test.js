const test = require("node:test");
const assert = require("node:assert/strict");
const bill = require("./bill");

test("no guests", () => assert.equal(bill(0), 0));
test("20 free cups", () => assert.equal(bill(20), 0));
