import generateBigArray from './bigArray.js';

function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return -1;
}

function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (array[mid] === target) {
      return mid;
    }

    if (array[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

const array1k = generateBigArray(1000);
const array100k = generateBigArray(100000);
const array10M = generateBigArray(10000000);

const target = 123456789;

console.time("Linear Search 1k");
linearSearch(array1k, target);
console.timeEnd("Linear Search 1k");

console.time("Linear Search 100k");
linearSearch(array100k, target);
console.timeEnd("Linear Search 100k");

console.time("Linear Search 10M");
linearSearch(array10M, target);
console.timeEnd("Linear Search 10M");

console.log("---");

console.time("Binary Search 1k");
binarySearch(array1k, target);
console.timeEnd("Binary Search 1k");

console.time("Binary Search 100k");
binarySearch(array100k, target);
console.timeEnd("Binary Search 100k");

console.time("Binary Search 10M");
binarySearch(array10M, target);
console.timeEnd("Binary Search 10M");

/*
Reflection:
Binary search was much faster. On 10 million items, linear search
took 12.2ms, but binary search took only 0.004ms.
Linear search checks every item one by one (O(n)).
Binary search cuts the array in half each step (O(log n)).
Binary search only works because the array is sorted.
*/