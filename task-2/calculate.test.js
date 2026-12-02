import { calculateAverage } from "./calculateAverage.js";
import { test, expect } from "vitest";

test("calculateAverage returns the correct average for an array of numbers", () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});
test("calculateAverage returns the number if there is only one number in the array", () => {
  expect(calculateAverage([5])).toBe(5);
});
test("calculateAverage returns null for an empty array", () => {
  expect(calculateAverage([])).toBeNull();
});
test("calculateAverage returns null for a non-array input", () => {
    expect(calculateAverage("not an array")).toBeNull();     
    expect(calculateAverage(123)).toBeNull();
    expect(calculateAverage({})).toBeNull();
}); 
test("calculateAverage returns null if any element in the array is not a number", () => {
    expect(calculateAverage([1, 2, "3"])).toBeNull();
    expect(calculateAverage([1, 2, null])).toBeNull();
    expect(calculateAverage([1, 2, undefined])).toBeNull();
});

