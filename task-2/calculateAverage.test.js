import { describe, test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

describe("calculateAverage", () => {
  test("returns the average of [2, 4, 6]", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  test("returns the same number for a single-element array", () => {
    expect(calculateAverage([5])).toBe(5);
  });

  test("returns null for an empty array", () => {
    expect(calculateAverage([])).toBeNull();
  });

  test("returns null when the input is a string", () => {
    expect(calculateAverage("123")).toBeNull();
  });

  test("returns null when the input is null", () => {
    expect(calculateAverage(null)).toBeNull();
  });

  test("returns null when the array has a non-number", () => {
    expect(calculateAverage([1, 2, "3"])).toBeNull();
  });
});
