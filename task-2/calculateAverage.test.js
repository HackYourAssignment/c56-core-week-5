import { describe, expect, it } from 'vitest';
import { calculateAverage } from './calculateAverage.js';

describe('Function: calculateAverage', () => {
  describe('valid inputs', () => {
    it('calculates the average of valid numbers', () => {
      expect(calculateAverage([2, 4, 6])).toBe(4);
    });

    it('returns the only number from an array', () => {
      expect(calculateAverage([5])).toBe(5);
    });

    it('handles negative numbers', () => {
      expect(calculateAverage([-2, -4, -6])).toBe(-4);
    });

    it('handles a mix of positive and negative numbers', () => {
      expect(calculateAverage([-10, 10])).toBe(0);
    });

    it('handles zeros', () => {
      expect(calculateAverage([0, 0, 0])).toBe(0);
    });

    it('handles decimals', () => {
      expect(calculateAverage([0.1, 0.2])).toBeCloseTo(0.15);
    });

    it('can return a non-integer average', () => {
      expect(calculateAverage([1, 2])).toBe(1.5);
    });

    it('does not mutate the input array', () => {
      const input = [1, 2, 3];
      calculateAverage(input);
      expect(input).toEqual([1, 2, 3]);
    });
  });

  describe('invalid inputs', () => {
    it('returns null for an empty array', () => {
      expect(calculateAverage([])).toBeNull();
    });

    describe('non-array input', () => {
      it.each([
        ['a string', '123'],
        ['null', null],
        ['undefined', undefined],
        ['a number', 123],
        ['a boolean', true],
        ['a plain object', {}],
        ['an array-like object', { length: 2, 0: 1, 1: 2 }],
      ])('returns null for %s', (_label, input) => {
        expect(calculateAverage(input)).toBeNull();
      });
    });

    describe('array containing a non-number value', () => {
      it('returns null when one element is a numeric string', () => {
        expect(calculateAverage([1, 2, '3'])).toBeNull();
      });

      it('returns null when every element is a numeric string', () => {
        expect(calculateAverage(['1', '2', '3'])).toBeNull();
      });

      it('returns null when the invalid value is the first element', () => {
        expect(calculateAverage(['1', 2, 3])).toBeNull();
      });

      it.each([
        ['null', null],
        ['undefined', undefined],
        ['a boolean', true],
        ['an object', {}],
        ['a nested array', [1, 2]],
        ['a non-numeric string', 'abc'],
      ])('returns null when an element is %s', (_label, bad) => {
        expect(calculateAverage([1, bad, 3])).toBeNull();
      });
    });
  });

  // These document current behavior: NaN and Infinity have typeof "number",
  // so they pass the type check and flow into the math.
  describe('Edge cases & special numeric values', () => {
    it('returns NaN when the array contains NaN', () => {
      expect(calculateAverage([1, NaN, 3])).toBeNaN();
    });

    it('returns Infinity when the array contains Infinity', () => {
      expect(calculateAverage([1, Infinity])).toBe(Infinity);
    });
  });
});
