import generateBigArray from "./bigArray.js";

function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return "unsuccessful";
}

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

  return "unsuccessful";
}

const target = 123456789; // does not exist in any array

// arrays are created here, BEFORE any timer starts
const tests = [
  { label: "1k", array: generateBigArray(1000) },
  { label: "100k", array: generateBigArray(100000) },
  { label: "10M", array: generateBigArray(10000000) },
];

for (const test of tests) {
  console.time(`Linear Search ${test.label}`);
  linearSearch(test.array, target);
  console.timeEnd(`Linear Search ${test.label}`);
}

console.log("---");

for (const test of tests) {
  console.time(`Binary Search ${test.label}`);
  binarySearch(test.array, target);
  console.timeEnd(`Binary Search ${test.label}`);
}

/*
Reflection — which algorithm was faster? Binary Search

My results (times change a little on every run):
  Linear Search 1k:  ~0.13ms    Binary Search 1k:  ~0.10ms
  Linear Search 100k: ~2.9ms    Binary Search 100k: ~0.10ms
  Linear Search 10M:  ~23ms     Binary Search 10M:  ~0.01ms
*/
