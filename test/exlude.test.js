const assert = require("assert");
const { it, describe } = require("node:test");
const { difference } = require("../src/03_exclude_items");

describe("partitionBy", () => {
  it("should only return difference", () => {
    assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]);
  });

  it("should return same if there is no excluding", () => {
    assert.deepStrictEqual(difference([1, 1, 1, 1], []), [1, 1, 1, 1]);
  });
});
