import { createBigArray } from "./bigArray.js";
import {
  linearSearch,
  binarySearch
} from "./searchAlgorithms.js";

// Create arrays BEFORE measuring
const array1k = createBigArray(1_000);
const array100k = createBigArray(100_000);
const array1m = createBigArray(1_000_000);
const array10m = createBigArray(10_000_000);

const target = 123456789;

console.log("LINEAR SEARCH");

console.time("Linear 1k");
linearSearch(array1k, target);
console.timeEnd("Linear 1k");

console.time("Linear 100k");
linearSearch(array100k, target);
console.timeEnd("Linear 100k");

console.time("Linear 1M");
linearSearch(array1m, target);
console.timeEnd("Linear 1M");

console.time("Linear 10M");
linearSearch(array10m, target);
console.timeEnd("Linear 10M");

console.log("----------------");

console.log("BINARY SEARCH");

console.time("Binary 1k");
binarySearch(array1k, target);
console.timeEnd("Binary 1k");

console.time("Binary 100k");
binarySearch(array100k, target);
console.timeEnd("Binary 100k");

console.time("Binary 1M");
binarySearch(array1m, target);
console.timeEnd("Binary 1M");

console.time("Binary 10M");
binarySearch(array10m, target);
console.timeEnd("Binary 10M");