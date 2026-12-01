import generateBigArray from "./bigArray.js";

const thousandArray = generateBigArray(1000);
const hundredThousandArray = generateBigArray(100000);
const millionArray = generateBigArray(1000000);
const tenMillionArray = generateBigArray(10000000);

function linearSearch(array, target) {
  console.time(`Linear Search ${array.length}`);
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      console.timeEnd(`Linear Search ${array.length}`);
      return i;
    }
  }
  console.timeEnd(`Linear Search ${array.length}`);
  return null;
}

function binarySearch(array, target) {
  console.time(`Binary Search ${array.length}`);
  let left = 0;
  let right = array.length - 1;
  while (left <= right) {
    let middle = left + Math.floor((right - left) / 2);
    if (array[middle] < target) {
      left = middle + 1;
    } else if (array[middle] > target) {
      right = middle - 1;
    } else {
      //console.timeEnd(`Binary Search ${array.length}`);
      return middle;
    }
  }
  console.timeEnd(`Binary Search ${array.length}`);
  return null;
}

linearSearch(thousandArray, 123456789);
linearSearch(hundredThousandArray, 123456789);
linearSearch(millionArray, 123456789);
linearSearch(tenMillionArray, 123456789);
console.log("--------------------------------------------------");
binarySearch(thousandArray, 123456789);
binarySearch(hundredThousandArray, 123456789);
binarySearch(millionArray, 123456789);
binarySearch(tenMillionArray, 12345678);
