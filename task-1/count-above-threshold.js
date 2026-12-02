export function countAboveThreshold(numbers, threshold) {
  let count = 0;

  for (const number of numbers) {
    if (number > threshold) {
      count++;
    }
  }

  return count;
}