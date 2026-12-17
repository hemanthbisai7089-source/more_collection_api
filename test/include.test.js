const assert = require("assert");
const { it, describe } = require("node:test");
const { intersection } = require("../src/04_same_items");

describe("partitionBy", () => {
  it("should only return difference", () => {
    assert.deepStrictEqual(intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
  });

  it("should not return duplicates", () => {
    assert.deepStrictEqual(intersection([3, 3, 3, 3], [2, 3, 4]), [3]);
  });

  it("should work even reverse the inputs", () => {
    assert.deepStrictEqual(intersection([3, 2, 4], [3, 3, 3, 4]), [3, 4]);
  });
});
