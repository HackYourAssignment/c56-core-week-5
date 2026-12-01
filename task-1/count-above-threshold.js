function countAboveThreshold(numbers, threshold) {
  let result = 0;

  for (const number of numbers) {
    if (number > threshold) {
      result++;
    }
  }

  return result;
}

console.log(countAboveThreshold([1, 5, 10, 3], 4));
console.log(countAboveThreshold([7, 8, 9], 10));
console.log(countAboveThreshold([], 5));
