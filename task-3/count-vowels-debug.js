function countVowels(text) {
  if (typeof text !== "string") {
    return `Invalid input: expected a string`;
  }
  let count = 0;
  const cleanedText = text.toLowerCase();

  for (let i = 0; i < text.length; i++) {
    if (
      cleanedText[i] === "a" ||
      cleanedText[i] === "e" ||
      cleanedText[i] === "i" ||
      cleanedText[i] === "o" ||
      cleanedText[i] === "u"
    ) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("hello")); // returns 2
console.log(countVowels("javascript")); // returns 3
console.log(countVowels("")); // returns 0
