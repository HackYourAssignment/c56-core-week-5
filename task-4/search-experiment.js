// Write your code here
// Use generateBigArray to create a big array numbers.
// Example: generateBigArray(1000000) will create an array of 1 million numbers.
import { generateBigArray } from "./bigArray.js";

function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    let middle = left + Math.floor((right - left) / 2);
    if (array[middle] < target) {
      left = middle + 1;
    } else if (array[middle] > target) {
      right = middle - 1;
    } else {
      return middle;
    }
  }
  return "Unsuccessful";
}

// Linear search function
function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return "Unsuccessful";
}

const target = 123456789;
const array1K = generateBigArray(1000);
const array100K = generateBigArray(100000);
const array1M = generateBigArray(1000000);
const array10M = generateBigArray(10000000);

console.time("Linear Search 1K");
linearSearch(array1K, target);
console.timeEnd("Linear Search 1K");

console.time("Linear Search 100K");
linearSearch(array100K, target);
console.timeEnd("Linear Search 100K");

console.time("Linear Search 1M");
linearSearch(array1M, target);
console.timeEnd("Linear Search 1M");

console.time("Linear Search 10M");
linearSearch(array10M, target);
console.timeEnd("Linear Search 10M");

console.time("Binary Search 1K");
binarySearch(array1K, target);
console.timeEnd("Binary Search 1K");

console.time("Binary Search 100K");
binarySearch(array100K, target);
console.timeEnd("Binary Search 100K");

console.time("Binary Search 1M");
binarySearch(array1M, target);
console.timeEnd("Binary Search 1M");

console.time("Binary Search 10M");
binarySearch(array10M, target);
console.timeEnd("Binary Search 10M");

//Binary search is faster than Linear search (based on results)
