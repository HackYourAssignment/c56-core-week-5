// Write your code here
// Use generateBigArray to create a big array numbers.
// Example: generateBigArray(1000000) will create an array of 1 million numbers.

import { generateBigArray } from "./bigArray.js";

function binary_search(array, target) {
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    const middle= left + Math.floor((right - left) / 2);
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

function linear_search(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return -1;
}
const sizes=[1000,100000,10000000];
for (const size of sizes) {
    const bigArraylinear = generateBigArray(size);
    const target = 123456789;
    console.log(`\n ---  ArraySize: ${size}  ---`);

    console.time("linear_search");
    console.log(linear_search(bigArraylinear, target));
    console.timeEnd("linear_search");

    console.time("binary_search");
    console.log(binary_search(bigArraylinear, target));
    console.timeEnd("binary_search");

    //console.log("Binary result:", binary_search(bigArraylinear, target));
   // console.log("Linear result:", linear_search(bigArraylinear, target));
}

console.log("------  Conclusion  ---");
console.log("Binary search is faster than linear search for large arrays");