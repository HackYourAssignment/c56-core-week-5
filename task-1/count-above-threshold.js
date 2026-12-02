//Your code here
countAboveThreshold([1, 5, 10, 3], 4); // returns 2
countAboveThreshold([7, 8, 9], 10); // returns 0
countAboveThreshold([], 5); // returns 0

/**
 * JsDoc for editor hints
 * Counts how many values are greater than the threshold.
 * @param {number[]} arr
 * @param {number} threshold
 * @returns {number}
 */
function countAboveThreshold(arr, threshold) {
  if (!arr.length) {
    return 0;
  }

  return arr.filter(num => num > threshold).length;
}