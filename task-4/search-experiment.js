import { generateBigArray } from "./bigArray.js";

// Linear Search
function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return -1; //
}

// Binary Search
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

// Number that is not in the arrays
const target = 123456789;

console.log("=======array of 1000=======");
const arr1 = generateBigArray(1000);
console.log("\n--Linear--");
const arr1Linear = generateBigArray(1000);
console.log(
  `${target} was  ${linearSearch(arr1Linear, target) !== -1 ? "found on target" : "not found in the array"} `,
);
console.time("Linear Search 1k");
linearSearch(arr1, target);
console.timeEnd("Linear Search 1k");

console.log("\n--Binary--");
const arrBinary = generateBigArray(1000);
console.log(
  `${target} was  ${binarySearch(arrBinary, target) !== -1 ? "found on target" : "not found in the array"} `,
);
console.time("Binary Search 1k");
binarySearch(arr1, target);
console.timeEnd("Binary Search 1k");

// ======= Array of 100,000 =======

console.log("\n=======array of 100000=======");
const arr100k = generateBigArray(100000);

console.log("\n--Linear--");
console.log(
  `${target} was ${linearSearch(arr100k, target) !== -1 ? "found on target" : "not found in the array"}`,
);
console.time("Linear Search 100k");
linearSearch(arr100k, target);
console.timeEnd("Linear Search 100k");

console.log("\n--Binary--");
console.log(
  `${target} was ${binarySearch(arr100k, target) !== -1 ? "found on target" : "not found in the array"}`,
);
console.time("Binary Search 100k");
binarySearch(arr100k, target);
console.timeEnd("Binary Search 100k");

// ======= Array of 10,000,000 =======
console.log("\n=======array of 10000000=======");
const arr10M = generateBigArray(10000000);

console.log("\n--Linear--");
console.log(
  `${target} was ${linearSearch(arr10M, target) !== -1 ? "found on target" : "not found in the array"}`,
);
console.time("Linear Search 10M");
linearSearch(arr10M, target);
console.timeEnd("Linear Search 10M");

console.log("\n--Binary--");
console.log(
  `${target} was ${binarySearch(arr10M, target) !== -1 ? "found on target" : "not found in the array"}`,
);
console.time("Binary Search 10M");
binarySearch(arr10M, target);
console.timeEnd("Binary Search 10M");

console.log("==Conculusion==");
console.log(
  "Linear search is simple and and easy to write it and to understand it.\nwhile binary search can be a bit more complex to implement.\nIn small arrays while both algorithms are fast linear search tend to be faster than binary search.\nBut as the size of the data/array grows binary starts to win over linear search. That is what the examples above show. \nWhen the array is getting bigger linear search takes noticeable long time than binary search",
);
