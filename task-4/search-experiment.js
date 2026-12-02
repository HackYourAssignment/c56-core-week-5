import generateBigArray from "./bigArray.js";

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
    let mid = Math.floor((left + right) / 2);

    if (array[mid] === target) {
      return mid;
    } else if (array[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}

const sizes = [1000, 100000, 1000000, 10000000];
const target = 123456789;

for (const size of sizes) {
  const array = generateBigArray(size);

  console.time("Linear Search " + size);
  linearSearch(array, target);
  console.timeEnd("Linear Search " + size);

  console.time("Binary Search " + size);
  binarySearch(array, target);
  console.timeEnd("Binary Search " + size);
}
// Reflection:
// Results (ms): with 10,000,000 numbers, Linear Search took 8.812 and Binary Search took 0.017.
// Binary Search was faster than Linear Search at every size.
// When the array got bigger, Linear Search got slower,
// but Binary Search stayed almost the same.
// Linear Search checks elements one by one, so it looks at many elements.
// Binary Search divides the search area in half at every step.
// Binary Search only works if the array is sorted.
