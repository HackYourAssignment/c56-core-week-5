function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u" ||
      text[i] === "A" ||
      text[i] === "E" ||
      text[i] === "I" ||
      text[i] === "O" ||
      text[i] === "U"
    ) {
      count++;
    }
  }

  return count;
}
console.log(countVowels("Hello World"));
console.log(countVowels(""));
console.log(countVowels("LeTs-testMoRe"));
console.log(countVowels("WithNumbers09"));
console.log(countVowels("LavAl"));
