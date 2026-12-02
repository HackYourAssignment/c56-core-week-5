import { describe, test, expect } from "vitest";

import { calculateAverage } from "./calculateAverage.js";

describe("calculateAverage", () => {
  test("returns the average for a normal array of valid numbers", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  test("returns the number itself for a single-element array", () => {
    expect(calculateAverage([5])).toBe(5);
  });

  test("returns null for an empty array", () => {
    expect(calculateAverage([])).toBeNull();
  });
  test("", () => {});

  test("returns null when input is not an array,empty or undefined", () => {
    expect(calculateAverage("123")).toBeNull();
    expect(calculateAverage(null)).toBeNull();
    expect(calculateAverage(undefined)).toBeNull();
  });

  test("returns null when the array contains a non-number value", () => {
    expect(calculateAverage([1, 2, "3"])).toBeNull();
  });
});
