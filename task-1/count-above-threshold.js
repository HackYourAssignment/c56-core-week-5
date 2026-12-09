function countAboveThreshold(numbers, threshold) {
  let count = 0;
  if (numbers.length === 0) {
    return count;
  } else {
    for (const number of numbers) {
      if (number > threshold) {
        count++;
      }
    }
    return count;
  }
}
console.log(countAboveThreshold([], 3));
