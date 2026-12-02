import { describe, it, expect } from "vitest";
import { calculateAverage } from "./calculateAverage.js";

describe("calculateAverage", () => {
  it("calculates the average of numbers", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  it("returns null for an empty array", () => {
    expect(calculateAverage([])).toBeNull();
  });

  it("returns null when the input is not an array", () => {
    expect(calculateAverage("hello")).toBeNull();
  });

  it("returns null when the array contains a non-number", () => {
    expect(calculateAverage([2, "4", 6])).toBeNull();
  });

  it("calculates the average of one number", () => {
    expect(calculateAverage([8])).toBe(8);
  });

  it("calculates the average of negative numbers", () => {
    expect(calculateAverage([-2, -4, -6])).toBe(-4);
  });
});