// Write your code here
// Use generateBigArray to create a big array numbers.
// Example: generateBigArray(1000000) will create an array of 1 million numbers.
import generateBigArray from "./bigArray.js";
const array1k= generateBigArray(1000);
const array100k= generateBigArray(100000);
const array10m = generateBigArray(10000000);
const target = 123456789;
console.time("Linear Search 1k");
linearSearch(array1k, target);
console.timeEnd("Linear Search 1k");

console.time("Binary Search 1k");
binarySearch(array1k, target);
console.timeEnd("Binary Search 1k");

console.time("Linear Search 100k");
linearSearch(array100k, target);
console.timeEnd("Linear Search 100k");

console.time("Binary Search 100k");
binarySearch(array100k, target);
console.timeEnd("Binary Search 100k");

console.time("Linear Search 10m");
linearSearch(array10m, target);
console.timeEnd("Linear Search 10m");

console.time("Binary Search 10m");
binarySearch(array10m, target);
console.timeEnd("Binary Search 10m");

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
export { linearSearch, binarySearch };

//Linear Search checks each element one by one, while Binary Search cuts the search area in half each time.
//Binary Search is faster for large sorted arrays: O(log n) compared to Linear Search's O(n).