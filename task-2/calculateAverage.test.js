import { test, expect } from 'vitest';
import { calculateAverage } from './calculateAverage.js';

test('returns the average of valid numbers', () => {
  expect(calculateAverage([2, 4, 6])).toBe(4);
});

test('returns the number itself for a single-item array', () => {
  expect(calculateAverage([5])).toBe(5);
});

test('returns null for an empty array', () => {
  expect(calculateAverage([])).toBe(null);
});

test('returns null when input is not an array', () => {
  expect(calculateAverage("123")).toBe(null);
  expect(calculateAverage(null)).toBe(null);
});

test('returns null when array contains a non-number', () => {
  expect(calculateAverage([1, 2, "3"])).toBe(null);
});
