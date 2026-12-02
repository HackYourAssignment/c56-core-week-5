import { describe, it, expect } from 'vitest';
import { calculateAverage } from './calculateAverage.js';

describe('calculateAverage', () => {
  it('returns the average of valid numbers', () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  it('returns the number itself for an array with a single number', () => {
    expect(calculateAverage([5])).toBe(5);
  });

  it('returns null for an empty array', () => {
    expect(calculateAverage([])).toBe(null);
  });

  it('returns null when the input is not an array', () => {
    expect(calculateAverage('123')).toBe(null);
  });

  it('returns null when the array contains a non-number value', () => {
    expect(calculateAverage([1, 2, '3'])).toBe(null);
  });
});