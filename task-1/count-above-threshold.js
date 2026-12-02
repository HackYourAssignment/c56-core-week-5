//Your code here
function countAboveThreshold(numbers, threshold) {
  let count = 0;

  for (let number of numbers) {
    if (number > threshold) {
      count++;
    }
  }

  return count;
}

console.log(countAboveThreshold([1, 5, 10, 3], 4)); // 2
console.log(countAboveThreshold([7, 8, 9], 10)); // 0
console.log(countAboveThreshold([], 5)); // 0
console.log(countAboveThreshold([5, 5, 6], 5)); // 1
