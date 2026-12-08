//Your code here
function countAboveThreshold(numbers, threshold) {
    let count = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > threshold) {
            count++;
        }
    }

    return count;
}

// Testing examples:
// console.log(countAboveThreshold([1, 5, 10, 3], 4)); // 2
// console.log(countAboveThreshold([7, 8, 9], 10)); // 0
// console.log(countAboveThreshold([], 5)); // 0