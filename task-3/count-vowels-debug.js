function countVowels(text) {
  let count = 0;
  text = text.toLowerCase();
  for (let i = 1; i < text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      count++;
    }
  }

  return count;
}
console.log(countVowels("hEllo")); // returns 2
console.log(countVowels("javascript")); // returns 3
console.log(countVowels("")); // returns 0
console.log(countVowels("JAVA")); // returns 2
