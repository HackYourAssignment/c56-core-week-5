import generateBigArray from "./bigArray.js";
function binary_search(array, target) {
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    let middle = left + Math.floor((right - left) / 2);
    if (array[middle] < target) {
      left = middle + 1;
    } else if (array[middle] > target) {
      right = middle - 1;
    } else return middle;
  }
  return "unsuccessful";
}
function linear_search(array, target) {
  for (let i = 0; i <= array.length - 1; i++) {
    if (array[i] === target) {
      return i;
    }
  }
  return "unsuccessful";
}

//Linear Search 1k: 0ms
let arraySize = 0;
for (let i = 3; i < 8; i++) {
  arraySize = Math.pow(10, i);
  if (i === 4) {
    continue;
  }
  let startTime = performance.now();
  linear_search(generateBigArray(arraySize), 123456789);
  let endTime = performance.now();
  console.log(
    `Linear Search ${arraySize}: ${(endTime - startTime).toFixed(2)}ms`,
  );
}
console.log("---");
//Binary Search 1k: 0ms
arraySize = 0;
for (let i = 3; i < 8; i++) {
  arraySize = Math.pow(10, i);
  if (i === 4) {
    continue;
  }
  let startTime = performance.now();
  binary_search(generateBigArray(arraySize), 123456789);
  let endTime = performance.now();
  console.log(
    `Binary Search ${arraySize}: ${(endTime - startTime).toFixed(2)}ms`,
  );
}
