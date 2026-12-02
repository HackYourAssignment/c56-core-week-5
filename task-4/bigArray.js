// you can use this function to generate a big array of the specified size
// It contains numbers from 0 to size - 1
// Example: generateBigArray(5) will return [0, 1, 2, 3, 4]
function generateBigArray(size) {
  const array = new Array(size);
  for (let i = 0; i < size; i++) {
    array[i] = i;
  }
  return array;
}
// LINIEAR SEARCH

function search(arr, target) {
  const n = arr.length;

  // Iterate linearly through the array
  for (let i = 0; i < n; i++) if (arr[i] === target) return i;
  return -1;
}

// Driver Code
const arr1 = [2, 3, 4, 7, 1, 5];
const target1 = 7;
const index1 = search(arr1, target1);
console.log(index1);

// BINARY SEARCH
function binarySearch(arr, target, low, high) {
  // Repeat until the pointers low and
  // high meet each other
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);

    if (arr[mid] === target) return mid;

    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

// Driver Code
const arr = [2, 3, 4, 7, 9, 10];
const n = arr.length;
const target = 7;
const low = 0;
const high = n;
const index = binarySearch(arr, target, low, high);
console.log(index);

export { generateBigArray };
