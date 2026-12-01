function countVowels(text) {
  let count = 0;
  const lowerText = text.toLowerCase();
  for (let i = 0; i < text.length; i++) {
    if (
      lowerText[i] === "a" ||
      lowerText[i] === "e" ||
      lowerText[i] === "i" ||
      lowerText[i] === "o" ||
      lowerText[i] === "u"
    ) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Hello"));
console.log(countVowels("JavaScript"));
console.log(countVowels("Apple"));
console.log(countVowels("Peanut butter"));
console.log(countVowels(""));
