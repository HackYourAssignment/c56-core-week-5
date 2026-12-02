import { test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

test("calculate average of [2, 4, 6] to equal 4", () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});
test("calculate average of [5] to equal 5", () => {
  expect(calculateAverage([5])).toBe(5);
});
test("calculate average of [] to equal null", () => {
  expect(calculateAverage([])).toBe(null);
});
test('calculate average of "123" to equal null', () => {
  expect(calculateAverage("123")).toBe(null);
});
test('calculate average of [1,2,"3"] to equal null', () => {
  expect(calculateAverage([1, 2, "3"])).toBe(null);
});
