import { merge } from "../src/merge";

describe("merge()", () => {
  test("should merge and sort ascending", () => {
    const col1 = [9, 7, 5, 3, 1];      
    const col2 = [0, 2, 4, 6, 8];      
    const col3 = [0, 1, 2, 10, 11]; 

    const result = merge(col1, col2, col3);

    expect(result).toEqual([
        0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
    ]);
  });
});
