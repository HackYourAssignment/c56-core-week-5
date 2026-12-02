import { test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

test("returns the average of numbers", () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});

test("returns a single number", () => {
  expect(calculateAverage([5])).toBe(5);
});

test("returns null for an empty array", () => {
  expect(calculateAverage([])).toBeNull();
});

test("returns null for non-array input", () => {
  expect(calculateAverage("123")).toBeNull();
});

test("returns null for a non-number value", () => {
  expect(calculateAverage([1, 2, "3"])).toBeNull();
});
