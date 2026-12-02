export function createBigArray(size) {
  return Array.from({ length: size }, (_, i) => i);
}
function generateBigArray(size) {
  const array = new Array(size);
  for (let i = 0; i < size; i++) {
    array[i] = i;
  }
  return array;
};

export default generateBigArray;