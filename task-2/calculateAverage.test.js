import { describe, it, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

describe("calculateAverage", () => {
  it("calculates the average of multiple numbers", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  it("returns the number when the array contains one number", () => {
    expect(calculateAverage([5])).toBe(5);
  });

  it("returns null for an empty array", () => {
    expect(calculateAverage([])).toBeNull();
  });

  it("returns null when the input is a string", () => {
    expect(calculateAverage("123")).toBeNull();
  });

  it("returns null when the input is null", () => {
    expect(calculateAverage(null)).toBeNull();
  });

  it("returns null when the array contains a string", () => {
    expect(calculateAverage([1, 2, "3"])).toBeNull();
  });

  it("returns null when the array contains undefined", () => {
    expect(calculateAverage([1, undefined, 3])).toBeNull();
  });

  it("handles negative numbers correctly", () => {
    expect(calculateAverage([-2, 4, 6])).toBeCloseTo(2.6667, 4);
  });

  it("handles decimal numbers correctly", () => {
    expect(calculateAverage([1.5, 2.5, 3])).toBe(2.3333333333333335);
  });
});