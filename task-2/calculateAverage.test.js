import { describe, test, expect } from 'vitest';
import { calculateAverage } from './calculateAverage.js';

describe('calculateAverage', () => {
  test('returns the average of valid numbers', () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
  });

  test('returns the average of a single number', () => {
    expect(calculateAverage([5])).toBe(5);
  });

  test('returns null for an empty array', () => {
    expect(calculateAverage([])).toBeNull();
  });

  test('returns null for a string input', () => {
    expect(calculateAverage('123')).toBeNull();
  });

  test('returns null for a null input', () => {
    expect(calculateAverage(null)).toBeNull();
  });

  test('returns null if the array contains a non-number', () => {
    expect(calculateAverage([1, 2, '3'])).toBeNull();
  });
});