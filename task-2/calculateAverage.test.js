import { test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

test("A normal case with valid numbers", () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});

test("An array with a single number", () => {
  expect(calculateAverage([5])).toBe(5);
});

test("An empty array", () => {
  expect(calculateAverage([])).toBe(null);
});

test("A non-array input", () => {
  expect(calculateAverage("123")).toBe(null);
  expect(calculateAverage(null)).toBe(null);
});

test("An array containing a non-number value", () => {
  expect(calculateAverage([1, 2, "3"])).toBe(null);
});
