import { test, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

test("Array with valid numbers", () => {
  const numbers = [2, 4, 6];
  const result = calculateAverage(numbers);
  expect(result).toBe(4);
});
test("Array with a single number", () => {
  const numbers = [5];
  const result = calculateAverage(numbers);
  expect(result).toBe(5);
});
test("An empty array", () => {
  const numbers = [];
  const result = calculateAverage(numbers);
  expect(result).toBe(null);
});
test("A non array input", () => {
  const numbers = "123";
  const result = calculateAverage(numbers);
  expect(result).toBe(null);
});
test("An array containing a non-number value", () => {
  const numbers = [1, 2, "3"];
  const result = calculateAverage(numbers);
  expect(result).toBe(null);
});
test("An array containing negative numbers", () => {
  const numbers = [-4, -1, -28];
  const result = calculateAverage(numbers);
  expect(result).toBe(-11);
});
