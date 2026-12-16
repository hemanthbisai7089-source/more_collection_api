const assert = require("assert");
const { it, describe } = require("node:test");
const { orderBy } = require("../src/02_sort_items");

describe("partitionBy", () => {
  it("should return empty array", () => {
    assert.deepStrictEqual(
      orderBy([1, 3, 2], (n) => n, "asc"),
      [1, 2, 3],
    );
  });

  it("should return empty array", () => {
    assert.deepStrictEqual(
      orderBy([1, 3, 2], (n) => n, "desc"),
      [3, 2, 1],
    );
  });
});
