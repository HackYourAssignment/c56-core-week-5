/*
Binary search was faster than linear search, especially
when searching large arrays.

Linear search checks every element until it finds the
target or reaches the end of the array.

Binary search divides the search area in half during
each iteration, which reduces the number of comparisons.

Binary search has a time complexity of O(log n),
while linear search has a time complexity of O(n).

However, binary search requires a sorted array,
while linear search works with unsorted arrays as well.
*/
import generateBigArray from "./bigArray.js";
import { binarySearch, linearSearch } from "./search-experiment.js";

const sizes = [1000, 100000, 10000000];
const target = 123456789;

for (const size of sizes) {
  const array = generateBigArray(size);

  console.log(`\nArray size: ${size}`);

  console.time("Binary Search");
  const binaryResult = binarySearch(array, target);
  console.timeEnd("Binary Search");

  console.time("Linear Search");
  const linearResult = linearSearch(array, target);
  console.timeEnd("Linear Search");

  console.log("Binary result:", binaryResult);
  console.log("Linear result:", linearResult);
}