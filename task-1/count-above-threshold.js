function countAboveThreshold(numbers, threshold) {
  let count = 0;
  if (numbers.length !== 0) {
    for (let num of numbers) {
      if (num > threshold) {
        count++;
      }
    }
  }
  return count;
}
const arr1 = countAboveThreshold([2, 3, 5, 7], 3);
const arr2 = countAboveThreshold([10, 5, 7], 2);
const arr3 = countAboveThreshold([12, 4, 10], 22);
const arr4 = countAboveThreshold([], 22);

console.log(`There are ${arr1} numbers above the threshold.`);
console.log(`There are ${arr2} numbers above the threshold.`);
console.log(`There are ${arr3} numbers above the threshold.`);
console.log(`There are ${arr4} numbers above the threshold.`);
