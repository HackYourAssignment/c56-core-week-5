import { calculateAverage } from "./calculateAverage.js";
import { test, expect } from "vitest";

// Unit tests
test("the input is not an array", () => {
  expect(calculateAverage("not an array")).toBeNull();
});

test("the input is an empty array", () => {
  expect(calculateAverage([])).toBeNull();
});

test("the input is an array with non-number elements", () => {
  expect(calculateAverage([1, 2, "three", 4])).toBeNull();
});

test("the input is an array with numbers", () => {
  expect(calculateAverage([1, 2, 3, 4])).toBe(2.5);
});
test("the array is an array with one number(5)", () => {
  expect(calculateAverage([5])).toBe(5);
});
