import { calculateAverage } from "./calculateAverage.js";
import * as vitest from "vitest";

vitest.test(`returns the average of an array of numbers`, () => {
  vitest.expect(calculateAverage([2, 4, 6])).toBe(4);
});

vitest.test(`returns the only number in a single-item array`, () => {
  vitest.expect(calculateAverage([5])).toBe(5);
});

vitest.test(`returns null for an empty array`, () => {
  vitest.expect(calculateAverage([])).toBe(null);
});

vitest.test(`returns null when given a string`, () => {
  vitest.expect(calculateAverage("123")).toBe(null);
});

vitest.test(`returns null when given null`, () => {
  vitest.expect(calculateAverage(null)).toBe(null);
});

vitest.test(`returns null when the array contains a non-number`, () => {
  vitest.expect(calculateAverage([1, 2, "3"])).toBe(null);
});
