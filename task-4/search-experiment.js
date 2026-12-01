import generateBigArray from "./bigArray.js";

let size1k = generateBigArray(1000);
let size100k = generateBigArray(100000);
let size1M = generateBigArray(1000000);
let size10M = generateBigArray(10000000);

function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);

    if (array[middle] === target) {
      return middle;
    }

    if (target < array[middle]) {
      right = middle - 1;
    } else {
      left = middle + 1;
    }
  }
  return -1;
}

function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return -1;
}

console.group("Binary search");
console.time("Binary Search 1k: ");
binarySearch(size1k, 123456789);
console.timeEnd("Binary Search 1k: ");
console.time("Binary Search 100k: ");
binarySearch(size100k, 123456789);
console.timeEnd("Binary Search 100k: ");
console.time("Binary Search 1M: ");
binarySearch(size1M, 123456789);
console.timeEnd("Binary Search 1M: ");
console.time("Binary Search 10M: ");
binarySearch(size10M, 123456789);
console.timeEnd("Binary Search 10M: ");
console.groupEnd("Binary search");

console.group("Linear search");
console.time("Linear Search 1k: ");
linearSearch(size1k, 123456789);
console.timeEnd("Linear Search 1k: ");
console.time("Linear Search 100k: ");
linearSearch(size100k, 123456789);
console.timeEnd("Linear Search 100k: ");
console.time("Linear Search 1M: ");
linearSearch(size1M, 123456789);
console.timeEnd("Linear Search 1M: ");
console.time("Linear Search 10M: ");
linearSearch(size10M, 123456789);
console.timeEnd("Linear Search 10M: ");
console.groupEnd("Linear search");

/* 
I would comfortably say binary search was faster 
because it halves the remaining search area on each iteration.
 
Linear search, on the other hand, checks elements one by one. 
 For a missing value, it must check every element in the array;
 
 therefore, the performance difference should grow as the arrays become larger.
 */
