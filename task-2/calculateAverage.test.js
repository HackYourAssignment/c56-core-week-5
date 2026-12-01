import { test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

test("Test normal case with valid numbers", () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});

test("Test an array with a single number", () => {
  expect(calculateAverage([5])).toBe(5);
});

test("Test an empty array", () => {
  expect(calculateAverage([])).toBe(null);
});

test("Test a non-array input", () => {
  expect(calculateAverage("123")).toBe(null);
});

test("Test an array containing a non-number value", () => {
  expect(calculateAverage([1, 2, "3"])).toBe(null);
});
