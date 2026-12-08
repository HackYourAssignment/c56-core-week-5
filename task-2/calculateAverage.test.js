import { calculateAverage } from "./calculateAverage.js";
import { describe, it, expect } from "vitest";
describe("calculateAverage", () => {
    it("should calculate the average of an array of numbers", () => {
        expect(calculateAverage([2, 4, 6])).toBe(4);
    });

    it("should return the number when the array contains one number", () => {
        expect(calculateAverage([5])).toBe(5);
    });

    it("should return null when the array is empty", () => {
        expect(calculateAverage([])).toBe(null);
    });

    it("should return null when the input is not an array", () => {
        expect(calculateAverage("1,2,3")).toBe(null);
    });

    it("should return null when the array contains non-number elements", () => {
        expect(calculateAverage([1, "2", 3])).toBe(null);
    });

    it("should return null when input is null", () => {
        expect(calculateAverage(null)).toBe(null);
    });
});