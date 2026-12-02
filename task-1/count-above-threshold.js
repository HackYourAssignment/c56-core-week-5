function countAboveThreshold(numbers, threshold) {
  //create counter
  let count = 0;
  //loop in array
  for (const number of numbers) {
    //ckeck the condition
    if (number > threshold) {
      count++;
    }
  }
  return count;
}

console.log(countAboveThreshold([1, 5, 10, 3], 4)); // returns 2
console.log(countAboveThreshold([7, 8, 9], 10)); // returns 0
console.log(countAboveThreshold([], 5)); // returns 0
