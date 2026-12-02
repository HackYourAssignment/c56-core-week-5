function countVowels(text) {
  let count = 0;
  const lowerCased = text.toLowerCase();
  for (let i = 0; i < text.length; i++) {
    if (
      lowerCased[i] === "a" ||
      lowerCased[i] === "e" ||
      lowerCased[i] === "i" ||
      lowerCased[i] === "o" ||
      lowerCased[i] === "u"
    ) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("hello")); // returns 2
console.log(countVowels("javascript")); // returns 3
console.log(countVowels("")); // returns 0
console.log(countVowels("Aeiou")); // returns 5
