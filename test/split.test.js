const assert = require("assert");
const { it, describe } = require("node:test");
const { partitionBy } = require("../src/01_split_arrays");

describe("partitionBy", () => {
  it("should return empty array", () => {
    assert.deepStrictEqual(partitionBy([]), []);
  });

  it("should partition once", () => {
    assert.deepStrictEqual(
      partitionBy([1], (n) => n % 2),
      [[1]],
    );
  });

  it("should in same group", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3], (n) => n % 2),
      [[1, 3]],
    );
  });

  it("should two different groups", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5], (n) => n % 2),
      [[1, 3], [2, 4], [5]],
    );
  });

  it("should two different groups for mode 3", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 5], (n) => n % 3),
      [[1], [3], [2, 5]],
    );
  });
});
