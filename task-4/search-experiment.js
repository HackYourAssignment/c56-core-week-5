// Write your code here
// Use generateBigArray to create a big array numbers.
// Example: generateBigArray(1000000) will create an array of 1 million numbers.
import generateBigArray from './bigArray.js';

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return null;
}

function binarySearch(arr, target) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    let middle = Math.floor((start + end) / 2);

    if (arr[middle] === target) {
      return arr[middle];
    }
    if (target > arr[middle]) {
      start = middle + 1;
    }
    if (target < arr[middle]) {
      end = middle - 1;
    }
  }

  return null;
}

const arr = generateBigArray(10_000_000);

console.group('LINEAR');
console.time('linear_search');
const index = linearSearch(arr, 123456789);
console.timeEnd('linear_search');
console.log('index:', index);
console.groupEnd();

console.group('BINARY');
console.time('binary search');
const bin_indx = binarySearch(arr, 123456789);
console.timeEnd('binary search');
console.log('binary search index:', bin_indx);
console.groupEnd();