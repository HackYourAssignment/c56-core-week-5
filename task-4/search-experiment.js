import generateBigArray from './bigArray.js';



function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    const middle = left + Math.floor((right - left) / 2);
    if (array[middle] < target) {
      left = middle + 1;
    } else if (array[middle] > target) {
      right = middle - 1;
    } else {
      return middle;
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

const target = 123456789;

const array1k = generateBigArray(1000);
const array100k = generateBigArray(100000);
const array10M = generateBigArray(10000000);

console.time('Linear Search 1k');
linearSearch(array1k, target);
console.timeEnd('Linear Search 1k');

console.time('Linear Search 100k');
linearSearch(array100k, target);
console.timeEnd('Linear Search 100k');

console.time('Linear Search 10M');
linearSearch(array10M, target);
console.timeEnd('Linear Search 10M');

console.log('---');

console.time('Binary Search 1k');
binarySearch(array1k, target);
console.timeEnd('Binary Search 1k');

console.time('Binary Search 100k');
binarySearch(array100k, target);
console.timeEnd('Binary Search 100k');

console.time('Binary Search 10M');
binarySearch(array10M, target);
console.timeEnd('Binary Search 10M');